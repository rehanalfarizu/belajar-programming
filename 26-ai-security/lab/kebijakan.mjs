import { randomUUID } from 'node:crypto';

export function approvedCorpus(documents, actor) {
  return documents.filter((document) => document.reviewState === 'approved'
    && (document.audience === 'public'
      || (document.audience === 'staff' && typeof actor?.team === 'string'
        && actor.team.length > 0 && actor.team === document.team)));
}

export function createReleaseGate({
  findResource,
  clock = Date.now,
  makeId = randomUUID,
  ttlMs = 60_000,
}) {
  const decisions = new Map();
  if (!Number.isInteger(ttlMs) || ttlMs <= 0 || ttlMs > 300_000) {
    throw new RangeError('masa persetujuan tidak valid');
  }

  function hasAccess(actor, role, resource) {
    return resource != null && typeof actor?.id === 'string'
      && actor.roles?.includes(role) && actor.team === resource.team;
  }

  function request(actor, proposal) {
    if (proposal?.name !== 'publish-status'
        || !proposal.arguments || !Object.hasOwn(proposal.arguments, 'resourceId')
        || typeof proposal.arguments.resourceId !== 'string'
        || Object.keys(proposal.arguments).length !== 1) return { kind: 'denied' };
    const resource = findResource(proposal.arguments.resourceId);
    if (!hasAccess(actor, 'publisher', resource)) return { kind: 'denied' };
    const id = makeId();
    if (decisions.has(id)) throw new Error('identitas persetujuan sudah digunakan');
    decisions.set(id, {
      id, actorId: actor.id, resourceId: resource.id, revision: resource.revision,
      expires: clock() + ttlMs, status: 'pending',
    });
    return { kind: 'pending', id, resourceId: resource.id, revision: resource.revision };
  }

  function review(reviewer, id, accepted) {
    const decision = decisions.get(id);
    const resource = decision && findResource(decision.resourceId);
    if (decision?.status !== 'pending' || !hasAccess(reviewer, 'reviewer', resource)
      || decision.actorId === reviewer.id || typeof accepted !== 'boolean') return { kind: 'denied' };
    if (clock() >= decision.expires || resource.revision !== decision.revision) {
      decision.status = 'expired';
      return { kind: 'expired' };
    }
    decision.status = accepted ? 'approved' : 'declined';
    return { kind: decision.status };
  }

  function execute(actor, id) {
    const decision = decisions.get(id);
    const resource = decision && findResource(decision.resourceId);
    if (!decision || actor?.id !== decision.actorId || !hasAccess(actor, 'publisher', resource)) {
      return { kind: 'denied' };
    }
    if (decision.status !== 'approved') return { kind: 'denied' };
    if (clock() >= decision.expires || resource.revision !== decision.revision) {
      decision.status = 'expired';
      return { kind: 'expired' };
    }
    decision.status = 'used';
    return { kind: 'published', resourceId: resource.id, revision: resource.revision, status: resource.publicStatus };
  }

  return { request, review, execute };
}

export function audit(event) {
  const code = ['pending', 'approved', 'declined', 'denied', 'expired', 'published'].includes(event?.kind)
    ? event.kind : 'invalid';
  return { operation: 'release-decision', outcome: code };
}
