const URL_API = "https://script.google.com/macros/s/AKfycbzX1mLjP5wTNxWL39BQ8vhpo7_Uvc1olUD5CYF_Yy7UURdVA0P22opE6dL_P5busFmjbA/exec";

const AppCore = {
    datosGlobales: {},
    vistaActual: 'discurso',

    init: function() {
        window.addEventListener('online', () => this.evaluarRed(true));
        window.addEventListener('offline', () => this.evaluarRed(false));
        this.cargarDatos();
    },

    navigate: function(nombreVista) {
        this.vistaActual = nombreVista;
        this.render();
        window.scrollTo(0, 0);
    },

    render: function() {
        const appContainer = document.getElementById('app-container');
        if (this.vistaActual === 'discurso') {
            appContainer.innerHTML = ViewDiscurso.render(this.datosGlobales);
        } else if (this.vistaActual === 'congregacion') {
            appContainer.innerHTML = ViewCongregacion.render(this.datosGlobales);
        }
    },

    cargarDatos: async function() {
        if (!navigator.onLine) this.evaluarRed(false);

        try {
            if (!navigator.onLine) throw new Error("Offline");
            const res = await fetch(URL_API);
            const data = await res.json();
            
            this.datosGlobales = data;
            localStorage.setItem("app_data", JSON.stringify(data));
        } catch (e) {
            const respaldo = localStorage.getItem("app_data");
            if (respaldo) this.datosGlobales = JSON.parse(respaldo);
        }

        document.getElementById('loading').style.display = 'none';
        this.render();
    },

    guardarCambio: function(celda, valor) {
        // 1. Guardar en memoria local
        if (this.datosGlobales.discurso) {
            if (celda === 'C6') this.datosGlobales.discurso.C6_valor = valor;
            if (celda === 'E6') this.datosGlobales.discurso.E6_valor = valor;
            if (celda === 'G6') this.datosGlobales.discurso.G6_valor = valor;
            if (celda === 'B11') this.datosGlobales.discurso.B11_check = (valor === "true");
            if (celda === 'B12') this.datosGlobales.discurso.B12_check = (valor === "true");
            if (celda === 'E11') this.datosGlobales.discurso.E11_check = (valor === "true");
            localStorage.setItem("app_data", JSON.stringify(this.datosGlobales));
            this.render();
        }

        // 2. Encolar cambio para Apps Script
        let cola = JSON.parse(localStorage.getItem("cola_sync")) || [];
        cola.push({ celda, valor });
        localStorage.setItem("cola_sync", JSON.stringify(cola));

        this.procesarSincronizacion();
    },

    procesarSincronizacion: async function() {
        if (!navigator.onLine) return;
        let cola = JSON.parse(localStorage.getItem("cola_sync")) || [];
        if (cola.length === 0) return;

        while (cola.length > 0) {
            const item = cola[0];
            try {
                await fetch(`${URL_API}?celda=${item.celda}&valor=${encodeURIComponent(item.valor)}`, { method: 'POST' });
                cola.shift();
                localStorage.setItem("cola_sync", JSON.stringify(cola));
            } catch (e) {
                break;
            }
        }
    },

    evaluarRed: function(estaOnline) {
        const toast = document.getElementById('offline-toast');
        if (estaOnline) {
            toast.classList.remove('show');
            this.procesarSincronizacion();
        } else {
            toast.classList.add('show');
        }
    }
};

window.onload = () => AppCore.init();