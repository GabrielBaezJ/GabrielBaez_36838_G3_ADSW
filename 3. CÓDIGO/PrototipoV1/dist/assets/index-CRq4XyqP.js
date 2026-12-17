(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))c(a);new MutationObserver(a=>{for(const d of a)if(d.type==="childList")for(const e of d.addedNodes)e.tagName==="LINK"&&e.rel==="modulepreload"&&c(e)}).observe(document,{childList:!0,subtree:!0});function s(a){const d={};return a.integrity&&(d.integrity=a.integrity),a.referrerPolicy&&(d.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?d.credentials="include":a.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function c(a){if(a.ep)return;a.ep=!0;const d=s(a);fetch(a.href,d)}})();const U="simp_auth_token";function H(){return localStorage.getItem(U)}function F(n){n?localStorage.setItem(U,n):localStorage.removeItem(U)}async function m(n,i={}){const s=H(),c=new Headers(i.headers||{});s&&c.set("Authorization",`Bearer ${s}`),!(i.body instanceof FormData)&&!c.has("Content-Type")&&c.set("Content-Type","application/json");const a=await fetch(n,{...i,headers:c});if(!a.ok){let d=`Error ${a.status}`;try{const e=await a.json();e!=null&&e.error&&(d=e.error)}catch{}throw new Error(d)}return a.json()}async function Y(n,i){const s=H(),c=await fetch(`/api/excel/export/${n}`,{headers:s?{Authorization:`Bearer ${s}`}:{}});if(!c.ok)throw new Error("No se pudo descargar el Excel conciliado.");const a=await c.blob(),d=URL.createObjectURL(a),e=document.createElement("a");e.href=d,e.download=i,document.body.appendChild(e),e.click(),e.remove(),URL.revokeObjectURL(d)}function A(n){return n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}async function X(n,i,s){var O,G,z,V;n.innerHTML='<div class="card">Cargando hoja de conteo manual...</div>';const[c,a]=await Promise.all([m("/api/conteos/plantilla"),m("/api/conteos")]),d=c.productos,e=new Date().toISOString().slice(0,10),r=i.sucursalId||((O=s[0])==null?void 0:O.id)||"suc-carcelen",v=(t,y,u="")=>`
    <div class="trans-box">
      <div class="trans-box-title">
        <span>${y}</span>
        <input type="text" id="${t}-responsable" placeholder="Responsable" value="${A(u)}" style="width:140px; padding:3px 7px; font-size:12px;" />
      </div>
      <div class="trans-row"><span>PEDIDOS YA</span><input type="number" step="0.01" class="trans-input-${t}" id="${t}-pedidosYa" value="0" /></div>
      <div class="trans-row"><span>UBER</span><input type="number" step="0.01" class="trans-input-${t}" id="${t}-uber" value="0" /></div>
      <div class="trans-row"><span>RAPPI</span><input type="number" step="0.01" class="trans-input-${t}" id="${t}-rappi" value="0" /></div>
      <div class="trans-row"><span>TRANSFERENCIAS LOCAL</span><input type="number" step="0.01" class="trans-input-${t}" id="${t}-transferenciasLocal" value="0" /></div>
      <div class="trans-row"><span>CONSUMOS</span><input type="number" step="0.01" class="trans-input-${t}" id="${t}-consumos" value="0" /></div>
      <div class="trans-row total-row"><span>TOTAL</span><span id="${t}-total">$ 0.00</span></div>
      <div class="trans-row"><span>DIFERENCIA CON CUADRE</span><input type="number" step="0.01" id="${t}-diferenciaCuadre" value="0" /></div>
    </div>
  `,g=t=>{switch(t.modoConteo){case"PAQUETE_UNIDAD":return`
          <div class="conteo-input-group">
            <input type="number" min="0" step="1" class="cnt-paq" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">P +</span>
            <input type="number" min="0" step="any" class="cnt-uni" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">U</span>
            <span class="conteo-total-calc" id="tot-${t.id}">= 0 u <small>(1P=${t.unidadesPorPaquete}u)</small></span>
          </div>`;case"PAQUETE_BOTELLA":return`
          <div class="conteo-input-group">
            <input type="number" min="0" step="1" class="cnt-paq" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">P +</span>
            <input type="number" min="0" step="any" class="cnt-uni" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">B</span>
            <span class="conteo-total-calc" id="tot-${t.id}">= 0 u <small>(1P=${t.unidadesPorPaquete}B)</small></span>
          </div>`;case"PORCION_GRAMO":return`
          <div class="conteo-input-group">
            <input type="number" min="0" step="any" class="cnt-uni" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">porc.</span>
            <span class="conteo-total-calc" id="tot-${t.id}">= 0 g <small>(×${t.unidadesPorPaquete}g)</small></span>
          </div>`;case"CANASTA_PEQ_GR":return`
          <div class="conteo-input-group">
            <span class="conteo-unit-tag">PEQ</span>
            <input type="number" min="0" step="1" class="cnt-peq" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">GR</span>
            <input type="number" min="0" step="1" class="cnt-gr" data-id="${t.id}" value="0" />
            <span class="conteo-total-calc" id="tot-${t.id}">= 0</span>
          </div>`;case"LITRO":return`
          <div class="conteo-input-group">
            <input type="number" min="0" step="0.1" class="cnt-uni" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">Litros</span>
          </div>`;case"GRAMO":return`
          <div class="conteo-input-group">
            <input type="number" min="0" step="1" class="cnt-uni" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">g</span>
          </div>`;default:return`
          <div class="conteo-input-group">
            <input type="number" min="0" step="any" class="cnt-uni" data-id="${t.id}" value="0" />
            <span class="conteo-unit-tag">u</span>
          </div>`}};n.innerHTML=`
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Hoja de Conteo Manual de Materia Prima</h2>
          <p class="card-subtitle">Formato operativo de turno · Bacam Urban Food (Digitalización de hoja física)</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cargar-ultimo">Cargar último conteo</button>
          <button type="button" class="btn btn-primary" id="btn-guardar-conteo">Guardar Conteo</button>
          <button type="button" class="btn btn-dark" id="btn-sellar-conteo">Guardar y Sellar (Inmutable)</button>
        </div>
      </div>

      <div id="conteo-feedback"></div>

      <div class="sheet-header-grid">
        <div class="field">
          <label for="cnt-fecha">INVENTARIO / FECHA</label>
          <input type="date" id="cnt-fecha" value="${e}" />
        </div>
        <div class="field">
          <label for="cnt-sucursal">SUCURSAL</label>
          <select id="cnt-sucursal" ${i.role==="CAJERO"?"disabled":""}>
            ${s.map(t=>`<option value="${t.id}" ${t.id===r?"selected":""}>${A(t.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="cnt-turno">TURNO</label>
          <select id="cnt-turno">
            <option value="MAÑANA">MAÑANA</option>
            <option value="NOCHE">NOCHE</option>
          </select>
        </div>
        <div class="field">
          <label for="cnt-tipo">MOMENTO (RF010)</label>
          <select id="cnt-tipo">
            <option value="APERTURA">Apertura de Turno (RF010.1)</option>
            <option value="CAMBIO_TURNO">Cambio / Entrega (RF010.2)</option>
            <option value="CIERRE">Cierre de Turno (RF010.3)</option>
          </select>
        </div>
        <div class="field">
          <label for="cnt-cajero">ENCARGADO CAJERO</label>
          <input type="text" id="cnt-cajero" value="${A(i.nombre)}" />
        </div>
        <div class="field">
          <label for="cnt-cocina">ENCARGADO COCINA</label>
          <input type="text" id="cnt-cocina" placeholder="Ej. Rita" />
        </div>
      </div>

      <div class="table-wrap">
        <table class="conteo-table">
          <thead>
            <tr>
              <th style="width: 240px;">PRODUCTO</th>
              <th>CONTEO</th>
              <th style="width: 110px;">INGRESAR</th>
              <th style="width: 110px;">EGRESAR</th>
            </tr>
          </thead>
          <tbody>
            ${d.map(t=>`
              <tr data-prod-id="${t.id}">
                <td><strong>${A(t.nombre)}</strong></td>
                <td>${g(t)}</td>
                <td><input type="number" min="0" step="any" class="cnt-ing" data-id="${t.id}" value="0" /></td>
                <td><input type="number" min="0" step="any" class="cnt-egr" data-id="${t.id}" value="0" /></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="trans-grid">
        ${v("manana","RESPONSABLE TRANS MAÑANA",i.nombre)}
        ${v("noche","RESPONSABLE TRANS NOCHE","")}
      </div>

      <div class="grid-2" style="margin-top: 16px;">
        <div class="field">
          <label for="cnt-novedades">NOVEDADES DEL TURNO</label>
          <textarea id="cnt-novedades" rows="3" placeholder="Ej. 29 huevos producción, 2 bebidas y 178 g papa..."></textarea>
        </div>
        <div class="form-row">
          <div class="field">
            <label for="cnt-taxi">TAXI ($)</label>
            <input type="number" min="0" step="0.01" id="cnt-taxi" value="0" />
          </div>
          <div class="field">
            <label for="cnt-almuerzo">ALMUERZO ($)</label>
            <input type="number" min="0" step="0.01" id="cnt-almuerzo" value="0" />
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Historial de Conteos Registrados</h3>
          <p class="card-subtitle">Últimos conteos guardados en la sucursal</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Sucursal</th>
              <th>Turno / Momento</th>
              <th>Encargados</th>
              <th>Total Trans. Mañana</th>
              <th>Estado (RF010.3)</th>
              <th>Novedades</th>
            </tr>
          </thead>
          <tbody id="conteo-historial-body">
            ${D(a.conteos,s)}
          </tbody>
        </table>
      </div>
    </div>
  `;function l(t){var P,x,T,N;const y=document.getElementById(`tot-${t.id}`);if(!y)return;const u=Number(((P=n.querySelector(`.cnt-paq[data-id="${t.id}"]`))==null?void 0:P.value)||0),b=Number(((x=n.querySelector(`.cnt-uni[data-id="${t.id}"]`))==null?void 0:x.value)||0),$=Number(((T=n.querySelector(`.cnt-peq[data-id="${t.id}"]`))==null?void 0:T.value)||0),f=Number(((N=n.querySelector(`.cnt-gr[data-id="${t.id}"]`))==null?void 0:N.value)||0);if(t.modoConteo==="PAQUETE_UNIDAD"){const B=Math.round((u*t.unidadesPorPaquete+b)*100)/100;y.innerHTML=`= ${B} u <small>(1P=${t.unidadesPorPaquete}u)</small>`}else if(t.modoConteo==="PAQUETE_BOTELLA"){const B=Math.round((u*t.unidadesPorPaquete+b)*100)/100;y.innerHTML=`= ${B} u <small>(1P=${t.unidadesPorPaquete}B)</small>`}else if(t.modoConteo==="PORCION_GRAMO"){const B=Math.round(b*t.unidadesPorPaquete*100)/100;y.innerHTML=`= ${B} g <small>(×${t.unidadesPorPaquete}g)</small>`}else t.modoConteo==="CANASTA_PEQ_GR"&&(y.textContent=`= ${$+f}`)}for(const t of d)n.querySelectorAll(`.cnt-paq[data-id="${t.id}"], .cnt-uni[data-id="${t.id}"], .cnt-peq[data-id="${t.id}"], .cnt-gr[data-id="${t.id}"]`).forEach(y=>{y.addEventListener("input",()=>l(t))});function h(t){const y=n.querySelectorAll(`.trans-input-${t}`),u=()=>{let b=0;y.forEach(f=>{b+=Number(f.value||0)});const $=document.getElementById(`${t}-total`);$&&($.textContent=`$ ${b.toFixed(2)}`)};y.forEach(b=>b.addEventListener("input",u))}h("manana"),h("noche");function E(t){var u;const y=b=>{var $;return Number((($=document.getElementById(`${t}-${b}`))==null?void 0:$.value)||0)};return{responsable:((u=document.getElementById(`${t}-responsable`))==null?void 0:u.value)||"",pedidosYa:y("pedidosYa"),uber:y("uber"),rappi:y("rappi"),transferenciasLocal:y("transferenciasLocal"),consumos:y("consumos"),diferenciaCuadre:y("diferenciaCuadre")}}function S(t){document.getElementById("cnt-fecha").value=t.fecha,document.getElementById("cnt-sucursal").value=t.sucursalId,document.getElementById("cnt-turno").value=t.turno,document.getElementById("cnt-cajero").value=t.encargadoCajero,document.getElementById("cnt-cocina").value=t.encargadoCocina,document.getElementById("cnt-novedades").value=t.novedades,document.getElementById("cnt-taxi").value=String(t.taxi),document.getElementById("cnt-almuerzo").value=String(t.almuerzo);for(const u of t.items){const b=(f,P)=>{const x=n.querySelector(`.${f}[data-id="${u.productoId}"]`);x&&(x.value=String(P))};b("cnt-paq",u.paquetes),b("cnt-uni",u.unidades),b("cnt-peq",u.peq),b("cnt-gr",u.gr),b("cnt-ing",u.ingresar),b("cnt-egr",u.egresar);const $=d.find(f=>f.id===u.productoId);$&&l($)}const y=(u,b)=>{document.getElementById(`${u}-responsable`).value=b.responsable,document.getElementById(`${u}-pedidosYa`).value=String(b.pedidosYa),document.getElementById(`${u}-uber`).value=String(b.uber),document.getElementById(`${u}-rappi`).value=String(b.rappi),document.getElementById(`${u}-transferenciasLocal`).value=String(b.transferenciasLocal),document.getElementById(`${u}-consumos`).value=String(b.consumos),document.getElementById(`${u}-diferenciaCuadre`).value=String(b.diferenciaCuadre);const $=document.getElementById(`${u}-total`);$&&($.textContent=`$ ${b.total.toFixed(2)}`)};y("manana",t.transaccionesManana),y("noche",t.transaccionesNoche)}(G=document.getElementById("btn-cargar-ultimo"))==null||G.addEventListener("click",()=>{a.conteos.length>0&&S(a.conteos[0])});const p=async t=>{const y=document.getElementById("conteo-feedback");y.innerHTML="";try{const u=d.map(f=>{var P,x,T,N,B,K;return{productoId:f.id,nombre:f.nombre,modoConteo:f.modoConteo,paquetes:Number(((P=n.querySelector(`.cnt-paq[data-id="${f.id}"]`))==null?void 0:P.value)||0),unidades:Number(((x=n.querySelector(`.cnt-uni[data-id="${f.id}"]`))==null?void 0:x.value)||0),peq:Number(((T=n.querySelector(`.cnt-peq[data-id="${f.id}"]`))==null?void 0:T.value)||0),gr:Number(((N=n.querySelector(`.cnt-gr[data-id="${f.id}"]`))==null?void 0:N.value)||0),ingresar:Number(((B=n.querySelector(`.cnt-ing[data-id="${f.id}"]`))==null?void 0:B.value)||0),egresar:Number(((K=n.querySelector(`.cnt-egr[data-id="${f.id}"]`))==null?void 0:K.value)||0)}});await m("/api/conteos",{method:"POST",body:JSON.stringify({fecha:document.getElementById("cnt-fecha").value,sucursalId:document.getElementById("cnt-sucursal").value,turno:document.getElementById("cnt-turno").value,tipoConteo:document.getElementById("cnt-tipo").value,sellado:t,encargadoCajero:document.getElementById("cnt-cajero").value,encargadoCocina:document.getElementById("cnt-cocina").value,items:u,transaccionesManana:E("manana"),transaccionesNoche:E("noche"),novedades:document.getElementById("cnt-novedades").value,taxi:Number(document.getElementById("cnt-taxi").value||0),almuerzo:Number(document.getElementById("cnt-almuerzo").value||0)})}),y.innerHTML=`<div class="alert-banner alert-success">${t?"Conteo guardado y SELLADO inmutablemente.":"Conteo guardado correctamente y actualizado en Kardex."}</div>`;const b=await m("/api/conteos"),$=document.getElementById("conteo-historial-body");$&&($.innerHTML=D(b.conteos,s),w())}catch(u){y.innerHTML=`<div class="alert-banner alert-error">${A(u.message)}</div>`}};function w(){n.querySelectorAll(".btn-sellar-row").forEach(t=>{t.addEventListener("click",async()=>{const y=t.dataset.id;await m(`/api/conteos/${y}/sellar`,{method:"POST"});const u=await m("/api/conteos"),b=document.getElementById("conteo-historial-body");b&&(b.innerHTML=D(u.conteos,s),w())})})}w(),(z=document.getElementById("btn-guardar-conteo"))==null||z.addEventListener("click",()=>p(!1)),(V=document.getElementById("btn-sellar-conteo"))==null||V.addEventListener("click",()=>p(!0))}function D(n,i){return n.length===0?'<tr><td colspan="7">Sin conteos registrados aún.</td></tr>':n.map(s=>{var d;const c=((d=i.find(e=>e.id===s.sucursalId))==null?void 0:d.nombre)||s.sucursalId,a=s.sellado?'<span class="badge badge-green">Sellado (Inmutable)</span>':`<button type="button" class="btn btn-dark btn-sm btn-sellar-row" data-id="${s.id}">Sellar Turno</button>`;return`
        <tr>
          <td><strong>${A(s.fecha)}</strong></td>
          <td>${A(c)}</td>
          <td><span class="badge badge-gray">${A(s.turno)} · ${A(s.tipoConteo||"APERTURA")}</span></td>
          <td>${A(s.encargadoCajero)} / ${A(s.encargadoCocina||"-")}</td>
          <td>$ ${s.transaccionesManana.total.toFixed(2)}</td>
          <td>${a}</td>
          <td>${A(s.novedades||"-")}</td>
        </tr>`}).join("")}function o(n){return String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}async function j(n,i){var v,g;n.innerHTML='<div class="card">Cargando módulo de conciliación Excel POS...</div>';const[s,c,a]=await Promise.all([m("/api/conteos"),m("/api/excel/mapeos"),m("/api/productos")]);let d=c.conciliacionesExcel[0]||null;const e=l=>{if(!l)return'<div class="alert-banner alert-info">Sube el archivo Excel del sistema de facturación (ej. <code>INVENTARIO 13 DICIEMBRE 2026Original.xls</code>) para calcular automáticamente las 2 columnas de Conteo Físico y Diferencia.</div>';const h=l.filas.filter(p=>p.estadoSemaforo==="VERDE").length,E=l.filas.filter(p=>p.estadoSemaforo==="AMARILLO").length,S=l.filas.filter(p=>p.estadoSemaforo==="ROJO").length;return`
      <div class="form-row" style="justify-content: space-between; margin-bottom: 10px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <strong>Archivo:</strong> ${o(l.archivoNombre)}
          <span class="badge badge-green">Cuadrados: ${h}</span>
          <span class="badge badge-yellow">Sobrantes: ${E}</span>
          <span class="badge badge-red">Faltantes: ${S}</span>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="btn-export-excel">Descargar Excel Conciliado (.xlsx)</button>
      </div>
      <div class="table-wrap" style="max-height: 460px; overflow-y: auto;">
        <table>
          <thead>
            <tr>
              <th>Sucursal</th>
              <th>Servicio (POS)</th>
              <th>Categoria</th>
              <th>Cantidad Base</th>
              <th>Unidad Base</th>
              <th style="background:#92400e;">Conteo Físico (Calc.)</th>
              <th style="background:#92400e;">Diferencia (Conteo - Base)</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${l.filas.map(p=>{const w=p.estadoSemaforo==="VERDE"?"badge-green":p.estadoSemaforo==="AMARILLO"?"badge-yellow":p.estadoSemaforo==="ROJO"?"badge-red":"badge-gray";return`
                  <tr>
                    <td>${o(p.sucursal)}</td>
                    <td>
                      <strong>${o(p.servicio)}</strong>
                      ${p.detalleMapeo?`<div style="font-size:11px; color:#6b7280;">${o(p.detalleMapeo)}</div>`:""}
                    </td>
                    <td>${o(p.categoria)}</td>
                    <td><strong>${p.cantidadBase}</strong></td>
                    <td>${o(p.unidadBase)}</td>
                    <td><strong>${p.conteoManualCalculado!==null?p.conteoManualCalculado:"-"}</strong></td>
                    <td><strong>${p.diferenciaCalculada!==null?p.diferenciaCalculada:"-"}</strong></td>
                    <td><span class="badge ${w}">${o(p.estadoSemaforo)}</span></td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>`};n.innerHTML=`
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Conciliación Excel Facturación POS vs Conteo Manual</h2>
          <p class="card-subtitle">Acceso exclusivo Administrador · Calcula automáticamente las 2 columnas adicionales tras la tabla del POS</p>
        </div>
      </div>

      <div id="excel-feedback"></div>

      <form id="form-excel-upload" class="form-row">
        <div class="field">
          <label for="excel-file">Archivo Excel POS (.xls / .xlsx)</label>
          <input type="file" id="excel-file" accept=".xls,.xlsx" required />
        </div>
        <div class="field">
          <label for="excel-conteo">Conteo Manual de Referencia</label>
          <select id="excel-conteo" required>
            ${s.conteos.map(l=>{var E;const h=((E=i.find(S=>S.id===l.sucursalId))==null?void 0:E.nombre)||l.sucursalId;return`<option value="${l.id}">${o(l.fecha)} · ${o(h)} (${o(l.turno)}) - ${o(l.encargadoCajero)}</option>`}).join("")}
          </select>
        </div>
        <button type="submit" class="btn btn-primary">Procesar y Comparar</button>
      </form>

      <div id="excel-result-area">${e(d)}</div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Tabla de Equivalencia: Servicio POS ↔ Hoja Conteo Manual</h3>
          <p class="card-subtitle">Permite sumar varios ítems del conteo (ej. papas combo + pollo + grande + paquete → Papas fritas congeladas)</p>
        </div>
      </div>

      <form id="form-mapeo" class="form-row">
        <div class="field">
          <label for="map-servicio">Nombre en Excel POS (Columna Servicio)</label>
          <input type="text" id="map-servicio" placeholder="Ej. Papas fritas congeladas" required />
        </div>
        <div class="field">
          <label for="map-producto">Materia Prima en Conteo Manual</label>
          <select id="map-producto">
            ${a.productos.map(l=>`<option value="${l.id}">${o(l.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="max-width:140px;">
          <label for="map-factor">Factor Multiplicador</label>
          <input type="number" step="0.01" id="map-factor" value="1" required />
        </div>
        <button type="submit" class="btn btn-dark">Agregar Mapeo</button>
      </form>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Servicio POS (Excel)</th>
              <th>Materia Prima (Conteo Manual)</th>
              <th>Factor</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody id="mapeos-body">
            ${c.mapeosPos.map(l=>{const h=a.productos.find(E=>E.id===l.productoId);return`
                  <tr>
                    <td><strong>${o(l.servicioPos)}</strong></td>
                    <td>${o((h==null?void 0:h.nombre)||l.productoId)}</td>
                    <td>${l.factorConversion}</td>
                    <td><button type="button" class="btn btn-danger btn-sm btn-del-map" data-id="${l.id}">Eliminar</button></td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;const r=()=>{var l;(l=document.getElementById("btn-export-excel"))==null||l.addEventListener("click",async()=>{d&&await Y(d.id,`SIMP_Conciliado_${d.fecha}.xlsx`)})};r(),(v=document.getElementById("form-excel-upload"))==null||v.addEventListener("submit",async l=>{var w;l.preventDefault();const h=document.getElementById("excel-feedback");h.innerHTML="";const E=document.getElementById("excel-file"),S=document.getElementById("excel-conteo").value;if(!((w=E.files)!=null&&w[0]))return;const p=new FormData;p.append("archivo",E.files[0]),p.append("conteoId",S);try{d=(await m("/api/excel/procesar",{method:"POST",body:p})).conciliacion,document.getElementById("excel-result-area").innerHTML=e(d),r(),h.innerHTML='<div class="alert-banner alert-success">Excel procesado y comparado con el conteo manual correctamente.</div>'}catch(O){h.innerHTML=`<div class="alert-banner alert-error">${o(O.message)}</div>`}}),(g=document.getElementById("form-mapeo"))==null||g.addEventListener("submit",async l=>{l.preventDefault(),await m("/api/excel/mapeos",{method:"POST",body:JSON.stringify({servicioPos:document.getElementById("map-servicio").value,productoId:document.getElementById("map-producto").value,factorConversion:Number(document.getElementById("map-factor").value)})}),await j(n,i)}),n.querySelectorAll(".btn-del-map").forEach(l=>{l.addEventListener("click",async()=>{const h=l.dataset.id;await m(`/api/excel/mapeos/${h}`,{method:"DELETE"}),await j(n,i)})})}async function k(n){var a,d;n.innerHTML='<div class="card">Cargando catálogo maestro...</div>';const i=await m("/api/productos"),s=[{value:"UNIDAD",label:"Unidades directas"},{value:"PAQUETE_UNIDAD",label:"Paquetes + Unidades (P+U)"},{value:"PAQUETE_BOTELLA",label:"Paquetes + Botellas (P+B)"},{value:"PORCION_GRAMO",label:"Porciones → Gramos"},{value:"CANASTA_PEQ_GR",label:"Canastas PEQ / GR"},{value:"LITRO",label:"Litros"},{value:"GRAMO",label:"Gramos"}];n.innerHTML=`
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Sprint 0 · Catálogo Maestro de Materias Primas (RF001)</h2>
          <p class="card-subtitle">Registro, búsqueda predictiva, unidades por paquete y baja lógica sin pérdida de historial</p>
        </div>
      </div>
      <div id="prod-feedback"></div>
      <form id="form-producto" class="form-row">
        <div class="field" style="max-width:110px;">
          <label>SKU</label>
          <input type="text" id="prod-sku" placeholder="MP-026" required />
        </div>
        <div class="field">
          <label>Nombre Oficial</label>
          <input type="text" id="prod-nombre" placeholder="Ej. Aceite El Cocinero" required />
        </div>
        <div class="field">
          <label>Categoría</label>
          <select id="prod-cat">${i.categorias.filter(e=>e.activa).map(e=>`<option value="${e.id}">${o(e.nombre)}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label>Unidad</label>
          <select id="prod-uni">${i.unidades.filter(e=>e.activa).map(e=>`<option value="${e.id}">${o(e.nombre)} (${o(e.abreviatura)})</option>`).join("")}</select>
        </div>
        <div class="field" style="max-width:110px;">
          <label>Stock Mín.</label>
          <input type="number" min="0" id="prod-min" value="10" required />
        </div>
        <div class="field">
          <label>Modo Conteo</label>
          <select id="prod-modo">${s.map(e=>`<option value="${e.value}">${e.label}</option>`).join("")}</select>
        </div>
        <div class="field" style="max-width:110px;">
          <label>Unid/Paq</label>
          <input type="number" min="1" id="prod-upq" value="1" required />
        </div>
        <button type="submit" class="btn btn-primary">Registrar Insumo</button>
      </form>

      <div class="form-row" style="margin-top: 8px;">
        <div class="field" style="max-width: 320px;">
          <label>Buscar por SKU o Nombre</label>
          <input type="text" id="prod-search" placeholder="Filtrar catálogo..." />
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Insumo</th>
              <th>Categoría</th>
              <th>Unidad</th>
              <th>Modo Conteo</th>
              <th>Unid/Paq</th>
              <th>Stock Mín.</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody id="prod-tbody"></tbody>
        </table>
      </div>
    </div>
  `;const c=(e="")=>{const r=e.trim().toLowerCase(),v=i.productos.filter(g=>!r||g.sku.toLowerCase().includes(r)||g.nombre.toLowerCase().includes(r));document.getElementById("prod-tbody").innerHTML=v.map(g=>{var E,S;const l=((E=i.categorias.find(p=>p.id===g.categoriaId))==null?void 0:E.nombre)||"-",h=((S=i.unidades.find(p=>p.id===g.unidadId))==null?void 0:S.abreviatura)||"-";return`
          <tr>
            <td><strong>${o(g.sku)}</strong></td>
            <td>${o(g.nombre)}</td>
            <td>${o(l)}</td>
            <td>${o(h)}</td>
            <td><span class="badge badge-gray">${o(g.modoConteo)}</span></td>
            <td>${g.unidadesPorPaquete}</td>
            <td>${g.stockMinimo}</td>
            <td><span class="badge ${g.activo?"badge-green":"badge-red"}">${g.activo?"Activo":"Inactivo"}</span></td>
            <td>
              <button type="button" class="btn btn-secondary btn-sm btn-toggle-prod" data-id="${g.id}" data-act="${g.activo}">
                ${g.activo?"Inactivar":"Reactivar"}
              </button>
            </td>
          </tr>`}).join(""),n.querySelectorAll(".btn-toggle-prod").forEach(g=>{g.addEventListener("click",async()=>{const l=g.dataset.id,h=g.dataset.act==="true";await m(`/api/productos/${l}`,{method:"PUT",body:JSON.stringify({activo:!h})}),await k(n)})})};c(),(a=document.getElementById("prod-search"))==null||a.addEventListener("input",e=>{c(e.target.value)}),(d=document.getElementById("form-producto"))==null||d.addEventListener("submit",async e=>{e.preventDefault();const r=document.getElementById("prod-feedback");r.innerHTML="";try{await m("/api/productos",{method:"POST",body:JSON.stringify({sku:document.getElementById("prod-sku").value,nombre:document.getElementById("prod-nombre").value,categoriaId:document.getElementById("prod-cat").value,unidadId:document.getElementById("prod-uni").value,stockMinimo:Number(document.getElementById("prod-min").value),modoConteo:document.getElementById("prod-modo").value,unidadesPorPaquete:Number(document.getElementById("prod-upq").value)})}),await k(n)}catch(v){r.innerHTML=`<div class="alert-banner alert-error">${o(v.message)}</div>`}})}async function R(n){var c,a;n.innerHTML='<div class="card">Cargando unidades y categorías...</div>';const[i,s]=await Promise.all([m("/api/unidades"),m("/api/categorias")]);n.innerHTML=`
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Sprint 1 · Unidades de Medida (RF002)</h2>
            <p class="card-subtitle">Nombre y abreviatura únicos con control de integridad</p>
          </div>
        </div>
        <div id="uni-feedback"></div>
        <form id="form-unidad" class="form-row">
          <div class="field"><label>Nombre</label><input type="text" id="uni-nombre" placeholder="Ej. Caja" required /></div>
          <div class="field" style="max-width:100px;"><label>Abrev.</label><input type="text" id="uni-abrev" placeholder="cj" required /></div>
          <button type="submit" class="btn btn-primary">Crear</button>
        </form>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Nombre</th><th>Abrev.</th><th>Insumos</th><th>Estado</th><th>Acción</th></tr></thead>
            <tbody>
              ${i.unidades.map(d=>`
                <tr>
                  <td><strong>${o(d.nombre)}</strong></td>
                  <td>${o(d.abreviatura)}</td>
                  <td>${d.productosVinculados??0}</td>
                  <td><span class="badge ${d.activa?"badge-green":"badge-red"}">${d.activa?"Activa":"Inactiva"}</span></td>
                  <td><button type="button" class="btn btn-secondary btn-sm btn-tog-uni" data-id="${d.id}" data-act="${d.activa}">${d.activa?"Inactivar":"Activar"}</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Sprint 2 · Categorías de Inventario (RF003)</h2>
            <p class="card-subtitle">Clasificación de materias primas con conteo dinámico</p>
          </div>
        </div>
        <div id="cat-feedback"></div>
        <form id="form-categoria" class="form-row">
          <div class="field"><label>Nombre</label><input type="text" id="cat-nombre" placeholder="Ej. Congelados" required /></div>
          <div class="field"><label>Descripción</label><input type="text" id="cat-desc" placeholder="Descripción breve" /></div>
          <button type="submit" class="btn btn-primary">Crear</button>
        </form>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Categoría</th><th>Insumos</th><th>Estado</th><th>Acción</th></tr></thead>
            <tbody>
              ${s.categorias.map(d=>`
                <tr>
                  <td><strong>${o(d.nombre)}</strong><div style="font-size:11.5px;color:#6b7280;">${o(d.descripcion)}</div></td>
                  <td>${d.productosVinculados??0}</td>
                  <td><span class="badge ${d.activa?"badge-green":"badge-red"}">${d.activa?"Activa":"Inactiva"}</span></td>
                  <td><button type="button" class="btn btn-secondary btn-sm btn-tog-cat" data-id="${d.id}" data-act="${d.activa}">${d.activa?"Inactivar":"Activar"}</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,(c=document.getElementById("form-unidad"))==null||c.addEventListener("submit",async d=>{d.preventDefault();try{await m("/api/unidades",{method:"POST",body:JSON.stringify({nombre:document.getElementById("uni-nombre").value,abreviatura:document.getElementById("uni-abrev").value})}),await R(n)}catch(e){document.getElementById("uni-feedback").innerHTML=`<div class="alert-banner alert-error">${o(e.message)}</div>`}}),(a=document.getElementById("form-categoria"))==null||a.addEventListener("submit",async d=>{d.preventDefault();try{await m("/api/categorias",{method:"POST",body:JSON.stringify({nombre:document.getElementById("cat-nombre").value,descripcion:document.getElementById("cat-desc").value})}),await R(n)}catch(e){document.getElementById("cat-feedback").innerHTML=`<div class="alert-banner alert-error">${o(e.message)}</div>`}}),n.querySelectorAll(".btn-tog-uni").forEach(d=>{d.addEventListener("click",async()=>{try{const e=d;await m(`/api/unidades/${e.dataset.id}`,{method:"PUT",body:JSON.stringify({activa:e.dataset.act!=="true"})}),await R(n)}catch(e){document.getElementById("uni-feedback").innerHTML=`<div class="alert-banner alert-error">${o(e.message)}</div>`}})}),n.querySelectorAll(".btn-tog-cat").forEach(d=>{d.addEventListener("click",async()=>{try{const e=d;await m(`/api/categorias/${e.dataset.id}`,{method:"PUT",body:JSON.stringify({activa:e.dataset.act!=="true"})}),await R(n)}catch(e){document.getElementById("cat-feedback").innerHTML=`<div class="alert-banner alert-error">${o(e.message)}</div>`}})})}async function M(n,i){var c;n.innerHTML='<div class="card">Cargando administración del sistema...</div>';const s=await m("/api/admin/usuarios");n.innerHTML=`
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Sprint 1 · Administración de Perfiles y Roles (RF009.1 – RF009.2)</h2>
          <p class="card-subtitle">Patrón Facade · Control de roles, bloqueo automático tras 3 intentos fallidos y desbloqueo</p>
        </div>
      </div>
      <div id="usr-feedback"></div>
      <form id="form-usuario" class="form-row">
        <div class="field"><label>Usuario</label><input type="text" id="usr-username" placeholder="cajero.nuevo" required /></div>
        <div class="field"><label>Contraseña</label><input type="password" id="usr-pass" placeholder="***" required /></div>
        <div class="field"><label>Nombre completo</label><input type="text" id="usr-nombre" placeholder="Nombre Apellido" required /></div>
        <div class="field">
          <label>Rol</label>
          <select id="usr-role"><option value="CAJERO">CAJERO</option><option value="ADMIN">ADMIN</option></select>
        </div>
        <div class="field">
          <label>Sucursal (si Cajero)</label>
          <select id="usr-suc">${i.map(a=>`<option value="${a.id}">${o(a.nombre)}</option>`).join("")}</select>
        </div>
        <button type="submit" class="btn btn-primary">Crear Perfil</button>
      </form>

      <div class="table-wrap">
        <table>
          <thead><tr><th>Usuario</th><th>Nombre</th><th>Rol</th><th>Sucursal</th><th>Estado / Bloqueo</th><th>Acciones</th></tr></thead>
          <tbody>
            ${s.usuarios.map(a=>{var r;const d=((r=i.find(v=>v.id===a.sucursalId))==null?void 0:r.nombre)||"-",e=a.bloqueadoHasta&&new Date(a.bloqueadoHasta).getTime()>Date.now();return`
                  <tr>
                    <td><strong>${o(a.username)}</strong></td>
                    <td>${o(a.nombre)}</td>
                    <td><span class="badge badge-gray">${o(a.role)}</span></td>
                    <td>${o(d)}</td>
                    <td>
                      <span class="badge ${a.activo===!1?"badge-red":e?"badge-yellow":"badge-green"}">
                        ${a.activo===!1?"Inactivo":e?"Bloqueado":"Activo"}
                      </span>
                    </td>
                    <td style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="btn btn-secondary btn-sm btn-rol" data-id="${a.id}" data-role="${a.role}">
                        Cambiar a ${a.role==="ADMIN"?"CAJERO":"ADMIN"}
                      </button>
                      ${e?`<button type="button" class="btn btn-primary btn-sm btn-unblock" data-id="${a.id}">Desbloquear</button>`:""}
                    </td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Bitácora Inmutable de Accesos (RF009.3 – RF009.4)</h3>
            <p class="card-subtitle">Registro de inicios de sesión, intentos fallidos, bloqueos y cambios de rol</p>
          </div>
        </div>
        <div class="table-wrap" style="max-height:360px;overflow-y:auto;">
          <table>
            <thead><tr><th>Fecha</th><th>Usuario</th><th>Evento</th><th>Detalle</th></tr></thead>
            <tbody>
              ${s.bitacora.length===0?'<tr><td colspan="4">Sin eventos registrados aún.</td></tr>':s.bitacora.map(a=>{const d=a.evento==="LOGIN_EXITOSO"?"badge-green":a.evento==="CUENTA_BLOQUEADA"||a.evento==="LOGIN_FALLIDO"?"badge-red":"badge-gray";return`
                          <tr>
                            <td>${o(a.fecha.slice(0,19).replace("T"," "))}</td>
                            <td><strong>${o(a.username)}</strong></td>
                            <td><span class="badge ${d}">${o(a.evento)}</span></td>
                            <td>${o(a.detalle)}</td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Auditoría de Productos · Patrón Decorator (RF001)</h3>
            <p class="card-subtitle">Trazabilidad automática generada por ProductoAuditoriaDecorator</p>
          </div>
        </div>
        <div class="table-wrap" style="max-height:360px;overflow-y:auto;">
          <table>
            <thead><tr><th>Fecha</th><th>Usuario</th><th>Acción</th><th>Producto</th><th>Cambios</th></tr></thead>
            <tbody>
              ${s.auditoriaProductos.length===0?'<tr><td colspan="5">Sin modificaciones de productos registradas aún.</td></tr>':s.auditoriaProductos.map(a=>`
                        <tr>
                          <td>${o(a.fecha.slice(0,19).replace("T"," "))}</td>
                          <td>${o(a.usuario)}</td>
                          <td><span class="badge badge-yellow">${o(a.accion)}</span></td>
                          <td><strong>${o(a.productoNombre)}</strong></td>
                          <td>${o(a.cambios)}</td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,(c=document.getElementById("form-usuario"))==null||c.addEventListener("submit",async a=>{a.preventDefault();const d=document.getElementById("usr-feedback");d.innerHTML="";try{await m("/api/admin/usuarios",{method:"POST",body:JSON.stringify({username:document.getElementById("usr-username").value,password:document.getElementById("usr-pass").value,nombre:document.getElementById("usr-nombre").value,role:document.getElementById("usr-role").value,sucursalId:document.getElementById("usr-suc").value})}),await M(n,i)}catch(e){d.innerHTML=`<div class="alert-banner alert-error">${o(e.message)}</div>`}}),n.querySelectorAll(".btn-rol").forEach(a=>{a.addEventListener("click",async()=>{const d=a,e=d.dataset.role==="ADMIN"?"CAJERO":"ADMIN";await m(`/api/admin/usuarios/${d.dataset.id}`,{method:"PUT",body:JSON.stringify({role:e})}),await M(n,i)})}),n.querySelectorAll(".btn-unblock").forEach(a=>{a.addEventListener("click",async()=>{await m(`/api/admin/usuarios/${a.dataset.id}`,{method:"PUT",body:JSON.stringify({desbloquear:!0})}),await M(n,i)})})}async function q(n,i){var d;n.innerHTML='<div class="card">Cargando compras y Kardex...</div>';const[s,c]=await Promise.all([m("/api/compras"),m("/api/productos")]),a=new Date().toISOString().slice(0,10);n.innerHTML=`
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Sprint 4 · Gestión de Compras y Kardex (RF005)</h2>
          <p class="card-subtitle">Órdenes de compra con RUC, recepción automática en inventario y reverso controlado</p>
        </div>
      </div>
      <div id="cmp-feedback"></div>
      <form id="form-compra">
        <div class="form-row">
          <div class="field" style="max-width:170px;"><label>RUC Proveedor (13 dígitos)</label><input type="text" id="cmp-ruc" maxlength="13" placeholder="1790012345001" required /></div>
          <div class="field"><label>Razón Social</label><input type="text" id="cmp-prov" placeholder="Distribuidora Alimentos S.A." required /></div>
          <div class="field"><label>Sucursal Receptora</label><select id="cmp-suc">${i.map(e=>`<option value="${e.id}">${o(e.nombre)}</option>`).join("")}</select></div>
          <div class="field" style="max-width:150px;"><label>Fecha</label><input type="date" id="cmp-fecha" value="${a}" required /></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Materia Prima</label><select id="cmp-prod">${c.productos.filter(e=>e.activo).map(e=>`<option value="${e.id}">${o(e.nombre)}</option>`).join("")}</select></div>
          <div class="field" style="max-width:130px;"><label>Cantidad</label><input type="number" min="0.01" step="0.01" id="cmp-cant" value="10" required /></div>
          <div class="field" style="max-width:130px;"><label>Costo Unit. ($)</label><input type="number" min="0.01" step="0.01" id="cmp-costo" value="1.50" required /></div>
          <button type="submit" class="btn btn-primary">Registrar Orden de Compra</button>
        </div>
      </form>

      <div class="table-wrap" style="margin-top:14px;">
        <table>
          <thead>
            <tr><th>Orden</th><th>Fecha</th><th>Proveedor (RUC)</th><th>Sucursal</th><th>Detalle</th><th>Total</th><th>Estado</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            ${s.compras.length===0?'<tr><td colspan="8">No hay órdenes de compra registradas.</td></tr>':s.compras.map(e=>{var g;const r=((g=i.find(l=>l.id===e.sucursalId))==null?void 0:g.nombre)||e.sucursalId,v=e.estado==="RECIBIDA"?"badge-green":e.estado==="PENDIENTE"?"badge-yellow":"badge-red";return`
                        <tr>
                          <td><strong>${o(e.numeroOrden)}</strong></td>
                          <td>${o(e.fecha)}</td>
                          <td>${o(e.proveedorNombre)}<div style="font-size:11px;color:#6b7280;">${o(e.proveedorRuc)}</div></td>
                          <td>${o(r)}</td>
                          <td>${e.items.map(l=>`${o(l.nombre)} (×${l.cantidad})`).join(", ")}</td>
                          <td><strong>$ ${e.total.toFixed(2)}</strong></td>
                          <td><span class="badge ${v}">${o(e.estado)}</span></td>
                          <td style="display:flex;gap:6px;">
                            ${e.estado==="PENDIENTE"?`<button type="button" class="btn btn-primary btn-sm btn-rec-cmp" data-id="${e.id}">Recibir</button>`:""}
                            ${e.estado!=="ANULADA"?`<button type="button" class="btn btn-danger btn-sm btn-anu-cmp" data-id="${e.id}">Anular</button>`:""}
                          </td>
                        </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Movimientos de Kardex por Sucursal</h3>
          <p class="card-subtitle">Trazabilidad automática de ingresos, egresos y anulaciones</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Fecha</th><th>Sucursal</th><th>Producto</th><th>Tipo</th><th>Cantidad</th><th>Saldo Ant.</th><th>Saldo Nuevo</th><th>Referencia</th></tr></thead>
          <tbody>
            ${s.kardex.length===0?'<tr><td colspan="8">Sin movimientos en Kardex aún.</td></tr>':s.kardex.map(e=>{var v;const r=((v=i.find(g=>g.id===e.sucursalId))==null?void 0:v.nombre)||e.sucursalId;return`
                        <tr>
                          <td>${o(e.fecha.slice(0,16).replace("T"," "))}</td>
                          <td>${o(r)}</td>
                          <td><strong>${o(e.productoNombre)}</strong></td>
                          <td><span class="badge badge-gray">${o(e.tipo)}</span></td>
                          <td>${e.cantidad}</td>
                          <td>${e.saldoAnterior}</td>
                          <td><strong>${e.saldoNuevo}</strong></td>
                          <td>${o(e.referencia)}</td>
                        </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,(d=document.getElementById("form-compra"))==null||d.addEventListener("submit",async e=>{e.preventDefault();const r=document.getElementById("cmp-feedback");r.innerHTML="";try{const v=document.getElementById("cmp-prod");await m("/api/compras",{method:"POST",body:JSON.stringify({proveedorRuc:document.getElementById("cmp-ruc").value,proveedorNombre:document.getElementById("cmp-prov").value,sucursalId:document.getElementById("cmp-suc").value,fecha:document.getElementById("cmp-fecha").value,items:[{productoId:v.value,nombre:v.options[v.selectedIndex].text,cantidad:Number(document.getElementById("cmp-cant").value),costoUnitario:Number(document.getElementById("cmp-costo").value)}]})}),await q(n,i)}catch(v){r.innerHTML=`<div class="alert-banner alert-error">${o(v.message)}</div>`}}),n.querySelectorAll(".btn-rec-cmp").forEach(e=>{e.addEventListener("click",async()=>{await m(`/api/compras/${e.dataset.id}/recibir`,{method:"POST"}),await q(n,i)})}),n.querySelectorAll(".btn-anu-cmp").forEach(e=>{e.addEventListener("click",async()=>{const r=prompt("Ingrese el motivo obligatorio de anulación:");if(r)try{await m(`/api/compras/${e.dataset.id}/anular`,{method:"POST",body:JSON.stringify({motivo:r})}),await q(n,i)}catch(v){document.getElementById("cmp-feedback").innerHTML=`<div class="alert-banner alert-error">${o(v.message)}</div>`}})})}let C=null,L=[],I="conteo";const Q=document.getElementById("app");async function Z(){if(H())try{const i=await m("/api/auth/me");C=i.user,L=i.sucursales,I=C.role==="ADMIN"?"excel":"conteo",J();return}catch{F(null)}_()}function _(n=""){var s,c,a;Q.innerHTML=`
    <div class="login-wrapper">
      <div class="login-card">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
          <span class="brand-badge">SIMP</span>
          <strong style="font-size:18px;">Bacam Urban Food</strong>
        </div>
        <p style="color:#6b7280;margin:0 0 18px;font-size:13px;">
          Sistema de Inventario de Materia Prima · Sprints 0–3
        </p>
        ${n?`<div class="alert-banner alert-error">${n}</div>`:""}
        <form id="login-form">
          <div class="field" style="margin-bottom:12px;">
            <label for="login-user">Usuario</label>
            <input type="text" id="login-user" required placeholder="admin o cajero.carcelen" />
          </div>
          <div class="field" style="margin-bottom:16px;">
            <label for="login-pass">Contraseña</label>
            <input type="password" id="login-pass" required placeholder="123" />
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Ingresar al Sistema</button>
        </form>
        <div class="demo-pills">
          <span style="width:100%;font-size:11.5px;color:#6b7280;">Acceso rápido (prototipo):</span>
          <button type="button" class="btn btn-secondary btn-sm" id="quick-admin">Administrador (Todo + Excel)</button>
          <button type="button" class="btn btn-secondary btn-sm" id="quick-cajero">Cajero Carcelén (Solo Conteo)</button>
        </div>
      </div>
    </div>
  `;const i=async(d,e)=>{try{const r=await m("/api/auth/login",{method:"POST",body:JSON.stringify({username:d,password:e})});F(r.token),C=r.user,L=r.sucursales,I=C.role==="ADMIN"?"excel":"conteo",J()}catch(r){_(r.message)}};(s=document.getElementById("login-form"))==null||s.addEventListener("submit",d=>{d.preventDefault();const e=document.getElementById("login-user").value,r=document.getElementById("login-pass").value;i(e,r)}),(c=document.getElementById("quick-admin"))==null||c.addEventListener("click",()=>i("admin","123")),(a=document.getElementById("quick-cajero"))==null||a.addEventListener("click",()=>i("cajero.carcelen","123"))}function J(){var a,d,e;if(!C)return;const n=C.role==="ADMIN",i=[{group:"Operación Diaria",items:[{id:"excel",label:"Excel POS & Conciliación",icon:"📊"},{id:"conteo",label:"Conteo Manual (RF010)",icon:"📋"}]},{group:"Catálogos Maestros",items:[{id:"catalogo",label:"Productos (RF001)",icon:"📦"},{id:"unidades",label:"Unidades y Categorías",icon:"⚖️"}]},{group:"Compras y Seguridad",items:[{id:"compras",label:"Compras y Kardex (RF005)",icon:"🧾"},{id:"sistema",label:"Sistema y Auditoría (RF009)",icon:"🛡️"}]}],s=((a=i.flatMap(r=>r.items).find(r=>r.id===I))==null?void 0:a.label)||"Conteo Manual";Q.innerHTML=`
    <header class="topbar">
      <div class="topbar-brand">
        ${n?'<button type="button" class="mobile-menu-btn" id="btn-toggle-sidebar" aria-label="Abrir menú">☰</button>':""}
        <span class="brand-badge">SIMP</span>
        <span>Bacam Urban Food</span>
        <span style="color:#9ca3af;font-weight:400;font-size:13px;">/ ${s}</span>
      </div>
      <div class="topbar-user">
        <span>${C.nombre}</span>
        <span class="role-pill">${C.role}</span>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-logout">Salir</button>
      </div>
    </header>
    ${n?`
      <div class="admin-shell">
        <aside class="sidebar" id="admin-sidebar" aria-label="Menú principal de administración">
          ${i.map(r=>`
            <div>
              <div class="sidebar-section-label">${r.group}</div>
              <nav class="sidebar-nav">
                ${r.items.map(v=>`
                  <button
                    type="button"
                    class="sidebar-btn ${I===v.id?"active":""}"
                    data-tab="${v.id}"
                    ${I===v.id?'aria-current="page"':""}
                  >
                    <span aria-hidden="true">${v.icon}</span>
                    <span>${v.label}</span>
                  </button>`).join("")}
              </nav>
            </div>`).join("")}
          <div class="sidebar-footer">
            Alcance activo: <strong>Sprints 0–3</strong><br />
            3 sucursales conectadas
          </div>
        </aside>
        <main class="admin-main" id="view-container"></main>
      </div>`:'<main class="container" id="view-container"></main>'}
  `,(d=document.getElementById("btn-toggle-sidebar"))==null||d.addEventListener("click",()=>{var r;(r=document.getElementById("admin-sidebar"))==null||r.classList.toggle("open")}),document.querySelectorAll(".sidebar-btn").forEach(r=>{r.addEventListener("click",()=>{I=r.dataset.tab,J()})}),(e=document.getElementById("btn-logout"))==null||e.addEventListener("click",async()=>{try{await m("/api/auth/logout",{method:"POST"})}catch{}F(null),C=null,_()});const c=document.getElementById("view-container");C.role==="CAJERO"||I==="conteo"?X(c,C,L):I==="excel"?j(c,L):I==="catalogo"?k(c):I==="unidades"?R(c):I==="sistema"?M(c,L):I==="compras"&&q(c,L)}Z();
