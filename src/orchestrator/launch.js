/**
 * Simple orchestrator helper (demo)
 * WARNING: This is a demo/placeholder. Do not use as-is in production.
 */
const Docker = require('dockerode');
const docker = new Docker({ socketPath: '/var/run/docker.sock' });

module.exports.launch = async function(imageTag, instanceId) {
  const container = await docker.createContainer({ Image: imageTag, name: instanceId, HostConfig: { AutoRemove: true } });
  await container.start();
  return container.id;
};
