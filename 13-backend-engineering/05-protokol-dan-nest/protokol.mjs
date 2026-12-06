import 'reflect-metadata';
import { fileURLToPath } from 'node:url';
import { Controller, Get, Inject, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import { buildSchema, graphql } from 'graphql';
import { SignJWT, jwtVerify } from 'jose';
import { WebSocketServer } from 'ws';

const schema = buildSchema('type Query { status: Status! } type Status { state: String!, count: Int! }');

export function readGraph(query) {
  return graphql({ schema, source: query, rootValue: { status: { state: 'siap', count: 2 } } });
}

export function socketStatus() {
  const server = new WebSocketServer({ host: '127.0.0.1', port: 0, maxPayload: 64 });
  server.on('connection', (socket) => {
    socket.on('message', (message, binary) => {
      if (binary || message.toString('utf8') !== 'status') {
        socket.close(1008, 'Pesan tidak dikenal');
        return;
      }
      socket.send(JSON.stringify({ state: 'siap' }));
    });
  });
  return server;
}

const proto = fileURLToPath(new URL('./status.proto', import.meta.url));
const definition = protoLoader.loadSync(proto);
const { agenda } = grpc.loadPackageDefinition(definition);

export async function readRpc() {
  const server = new grpc.Server();
  server.addService(agenda.Status.service, { read: (call, output) => output(null, { state: 'siap' }) });
  const port = await new Promise((resolve, reject) => {
    server.bindAsync('127.0.0.1:0', grpc.ServerCredentials.createInsecure(), (error, value) => {
      if (error) reject(error);
      else resolve(value);
    });
  });
  const client = new agenda.Status('127.0.0.1:' + port, grpc.credentials.createInsecure());
  try {
    return await new Promise((resolve, reject) => {
      client.read({}, { deadline: Date.now() + 1500 }, (error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
    });
  } finally {
    client.close();
    await new Promise((resolve) => server.tryShutdown(resolve));
  }
}

export function makeLabVerifier(key) {
  const issuer = 'agenda-lab';
  const audience = 'agenda-client';

  return {
    issue(subject, now) {
      const seconds = Math.floor(now.getTime() / 1000);
      return new SignJWT({})
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(subject)
        .setIssuer(issuer)
        .setAudience(audience)
        .setIssuedAt(seconds)
        .setExpirationTime(seconds + 60)
        .sign(key);
    },
    async verify(token, now, expectedAudience = audience) {
      const { payload } = await jwtVerify(token, key, {
        issuer,
        audience: expectedAudience,
        algorithms: ['HS256'],
        currentDate: now,
      });
      return payload.sub;
    },
  };
}

class StatusProvider {
  read() {
    return { state: 'siap' };
  }
}

class StatusController {
  constructor(status) {
    this.status = status;
  }

  read() {
    return this.status.read();
  }
}

Injectable()(StatusProvider);
Inject(StatusProvider)(StatusController, undefined, 0);
Get()(StatusController.prototype, 'read', Object.getOwnPropertyDescriptor(StatusController.prototype, 'read'));
Controller('status')(StatusController);
class StatusModule {}
Module({ controllers: [StatusController], providers: [StatusProvider] })(StatusModule);

export function createNestLab() {
  return NestFactory.create(StatusModule, { logger: false });
}
