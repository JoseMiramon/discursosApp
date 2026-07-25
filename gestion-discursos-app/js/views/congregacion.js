const ViewCongregacion = {
    render: function(data) {
        const c = data.congregacion || {};
        const d = data.discurso || {};
        const tel = c.telefono ? c.telefono.toString().replace(/\D/g, '') : '';

        return `
            <div class="app-header">
                <button class="btn-back" onclick="AppCore.navigate('discurso')">←</button>
                <div class="header-title"><span>${c.nombre || d.D7 || 'Congregación'}</span></div>
                <span>📍</span>
            </div>
            <div class="app-content">
                <div class="card">
                    <div class="card-title-bar"><span>📅</span><span>Día y Hora de Reunión</span></div>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                        <div><div style="font-size:11px; color:#8d8d99;">DÍA</div><div>${c.dia || '-'}</div></div>
                        <div><div style="font-size:11px; color:#8d8d99;">HORA</div><div>${c.hora || '-'}</div></div>
                    </div>
                </div>

                <div class="card">
                    <div class="card-title-bar"><span>👤</span><span>Contacto Principal</span></div>
                    <div style="margin-bottom:10px;"><div style="font-size:11px; color:#8d8d99;">COORDINADOR</div><div>${c.coordinador || '-'}</div></div>
                    <div class="actions-container">
                        <div class="action-btn-row">
                            <a class="btn btn-compartir" href="${tel ? 'https://wa.me/52'+tel : '#'}" target="_blank">💬 WhatsApp</a>
                            <a class="btn btn-call" href="${tel ? 'tel:'+tel : '#'}">📞 Llamar</a>
                        </div>
                        <a class="btn btn-solicitar" href="${c.invitacion_url || '#'}" target="_blank">✉️ Enviar Invitación</a>
                    </div>
                </div>

                <div class="card">
                    <div class="card-title-bar"><span>🗺️</span><span>Dirección y Mapa</span></div>
                    <div style="font-size:13px; margin-bottom:10px;">${c.direccion || 'Sin dirección'}</div>
                    <a class="btn btn-directo" href="${c.mapa_url || '#'}" target="_blank">📍 Ver en Google Maps ↗</a>
                </div>

                <div class="card">
                    <div class="card-title-bar"><span>🔄</span><span>Intercambio Actual</span></div>
                    <div style="font-size:13px; white-space:pre-line;">${c.intercambio || 'Sin datos'}</div>
                </div>

                <div class="card">
                    <div class="card-title-bar"><span>⚙️</span><span>Gestión de Datos</span></div>
                    <div style="display:grid; grid-template-columns:1fr 1fr;">
                        <div><div style="font-size:11px; color:#8d8d99;">ÚLTIMA VISITA</div><div>${c.ultima_visita || '-'}</div></div>
                        <div><div style="font-size:11px; color:#8d8d99;">AÑO ACTUALIZACIÓN</div><div>${c.ano_actualizacion || '-'}</div></div>
                    </div>
                </div>
            </div>
        `;
    }
};