const router = require('express').Router();

router.get('/', (req, res) => {
    res.render('index', { title: 'Nexus Tech | Home' });
});

router.get('/servicios', (req, res) => {
    // Lógica: Enviamos datos dinámicos a la vista
    const listaServicios = [
        { id: 1, nombre: 'Cloud Computing', desc: 'Infraestructura de alto nivel.', icono: 'bi-cloud-check' },
        { id: 2, nombre: 'Ciberseguridad', desc: 'Protección total de datos.', icono: 'bi-shield-lock' },
        { id: 3, nombre: 'AI Solutions', desc: 'Automatización inteligente.', icono: 'bi-cpu' }
    ];
    res.render('servicios', { title: 'Servicios de Nexus', listaServicios });
});

module.exports = router;