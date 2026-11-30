/* Página 404: redireciona endereços antigos que mudaram de nome (notas renomeadas, ia.html). Sem dados do visitante. */
(function () {
  var MOVIDAS = {
    '/notas/pratical-ethical-hacking.html': '/notas/practical-ethical-hacking.html',
    '/notas/commonly-ports.html': '/notas/common-ports.html',
    '/notas/disc-usage-folder-sizes-cpu-info.html': '/notas/disk-usage-folder-sizes-cpu-info.html',
    '/notas/virtu.html': '/notas/virtualization.html',
    '/ia.html': '/solucoes-ia.html' // antiga página de IA; /ia agora é o curso (ia/index.html)
  };
  var destino = MOVIDAS[location.pathname];
  if (destino) location.replace(destino + location.hash);
})();
