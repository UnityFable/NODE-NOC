import { ServerApp } from './presentation/server.ts';

(async () => {
  main();
})();

function main() {
  ServerApp.start();
}