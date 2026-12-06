function status(code) {
  return { service: code, ready: code === 'booking' || code === 'catalog' };
}

module.exports = { status };
