const ViewDiscurso = {
    render: function(data) {
        const d = data.discurso || {};
        return `
            <div class="app-header">
                <div class="header-title"><span>📖</span><span>Discurso Público</span></div>
            </div>
            <div class="app-content">
                <div class="card" style="display:flex; justify-space-between; font-weight:bold; font-size:18px;">
                    <span>${d.D3 || ''}</span><span>📅</span>
                </div>

                <div class="card">
                    <div class="speaker-profile">
                        <div class="avatar"><svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5-4-8-4z"/></svg></div>
                        <div>
                            <div style="font-size:11px; color:#96969a;">ORADOR</div>
                            <div style="font-size:18px; font-weight:bold;">${d.D4 || ''}</div>
                        </div>
                    </div>
                    <div style="height:1px; background:#29292e; margin:10px 0;"></div>
                    <div class="clickable-congregacion" onclick="AppCore.navigate('congregacion')">
                        <div>
                            <div style="font-size:11px; color:#8d8d99;">CONGREGACIÓN</div>
                            <div style="font-size:15px; color:#9871f5; font-weight:600; text-decoration:underline;">${d.D7 || ''}</div>
                        </div>
                        <span style="color:#9871f5; font-size:18px;">›</span>
                    </div>
                </div>

                <div class="card">
                    <div style="font-size:15px; font-weight:600; margin-bottom:8px;">${d.D5 || ''}</div>
                    <div class="selectors-container">
                        ${this.renderSelect('C6', 'Oración Inicial', d.C6_opciones, d.C6_valor)}
                        ${this.renderSelect('E6', 'Imágenes', d.E6_opciones, d.E6_valor)}
                        ${this.renderSelect('G6', 'Canción', d.G6_opciones, d.G6_valor)}
                    </div>
                </div>

                <div class="actions-container">
                    <div class="action-btn-row">
                        <button class="btn btn-solicitar ${d.B11_check ? 'completed' : ''}" onclick="ViewDiscurso.accionBoton('${d.C11_url}', 'B11')">
                            <span>📩 Solicitar</span><span>${d.B11_check ? 'Enviado ✓' : 'Pendiente'}</span>
                        </button>
                        <button class="btn btn-compartir ${d.B12_check ? 'completed' : ''}" onclick="ViewDiscurso.accionBoton('${d.C12_url}', 'B12')">
                            <span>📢 Compartir</span><span>${d.B12_check ? 'Enviado ✓' : 'Pendiente'}</span>
                        </button>
                    </div>
                    <button class="btn btn-directo ${d.E11_check ? 'completed' : ''}" onclick="ViewDiscurso.accionBoton('${d.F11_url}', 'E11')">
                        <span>👤 Directo al Orador</span><span>${d.E11_check ? 'Enviado ✓' : 'Pendiente'}</span>
                    </button>
                </div>
            </div>
        `;
    },

    renderSelect: function(celda, label, opciones, valorActual) {
        const confirmed = valorActual ? 'confirmed' : '';
        let htmlOpts = `<option value="">-- Vacío --</option>`;
        (opciones || []).forEach(opt => {
            htmlOpts += `<option value="${opt}" ${opt === valorActual ? 'selected' : ''}>${opt}</option>`;
        });
        return `
            <div class="selector-field ${confirmed}">
                <span style="font-size:13px;">${label}</span>
                <select onchange="AppCore.guardarCambio('${celda}', this.value)">${htmlOpts}</select>
            </div>
        `;
    },

    accionBoton: function(url, celdaCheckbox) {
        if (url) {
            window.open(url, '_blank');
            AppCore.guardarCambio(celdaCheckbox, "true");
        }
    }
};