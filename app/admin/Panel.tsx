"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Invitacion } from "@/lib/almacen";
import { borrarInvitacion, crearInvitacion, editarInvitacion, marcarAsistencia, type Asistencia } from "./acciones";
import s from "./admin.module.css";

type Filtro = "todas" | "si" | "no" | "pendientes";
const FILTROS: [Filtro, string][] = [
  ["todas", "Todas"],
  ["si", "Asisten"],
  ["no", "No asisten"],
  ["pendientes", "Sin responder"],
];

const MAX_CUPOS = 12;

const fecha = (iso: string) =>
  new Date(iso).toLocaleString("es-CO", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Bogota",
  });

function waNumero(tel: string) {
  const d = tel.replace(/\D/g, "");
  return d.length === 10 && d.startsWith("3") ? `57${d}` : d;
}

type Props = {
  invitaciones: Invitacion[];
  origen: string;
  novios: string;
  /** Día, horas y lugares de la boda, ya formateados (una línea por dato). */
  detalles: string;
};

export function Panel({ invitaciones, origen, novios, detalles }: Props) {
  const router = useRouter();
  const [buscar, setBuscar] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [copiado, setCopiado] = useState<string | null>(null);
  const [editando, setEditando] = useState<Invitacion | "nueva" | null>(null);
  const [confirmando, setConfirmando] = useState<Invitacion | null>(null);
  const [pendiente, iniciar] = useTransition();
  const [borrando, setBorrando] = useState<string | null>(null);

  const link = (id: string) => `${origen}/i/${id}`;
  const mensaje = (inv: Invitacion) =>
    `Hola ${inv.nombre} 💌 Con mucho cariño les compartimos la invitación a nuestra boda.\n\n${detalles}\n\nHemos reservado ${inv.cupos} ${
      inv.cupos === 1 ? "lugar" : "lugares"
    } para ustedes. Ábranla y confirmen aquí: ${link(inv.id)}\n\n${novios}`;
  const wa = (inv: Invitacion) =>
    `https://wa.me/${waNumero(inv.telefono)}?text=${encodeURIComponent(mensaje(inv))}`;

  const totales = useMemo(() => {
    const cupos = invitaciones.reduce((n, i) => n + i.cupos, 0);
    const confirmadas = invitaciones.reduce((n, i) => n + (i.respuesta?.asiste ? i.respuesta.personas : 0), 0);
    const respondieron = invitaciones.filter((i) => i.respuesta).length;
    return { cupos, confirmadas, respondieron, pendientes: invitaciones.length - respondieron };
  }, [invitaciones]);

  const visibles = useMemo(() => {
    const q = buscar.trim().toLowerCase();
    return invitaciones.filter((i) => {
      if (q && !i.nombre.toLowerCase().includes(q)) return false;
      if (filtro === "si") return i.respuesta?.asiste === true;
      if (filtro === "no") return i.respuesta?.asiste === false;
      if (filtro === "pendientes") return !i.respuesta;
      return true;
    });
  }, [invitaciones, buscar, filtro]);

  const copiar = async (inv: Invitacion) => {
    try {
      await navigator.clipboard.writeText(link(inv.id));
    } catch {
      window.prompt("Copia el link:", link(inv.id));
    }
    setCopiado(inv.id);
    window.setTimeout(() => setCopiado((c) => (c === inv.id ? null : c)), 2500);
  };

  const quitar = (inv: Invitacion) => {
    if (!window.confirm(`¿Borrar la invitación de ${inv.nombre}? Su link dejará de funcionar.`)) return;
    setBorrando(inv.id);
    iniciar(async () => {
      try {
        await borrarInvitacion(inv.id);
        router.refresh();
      } finally {
        setBorrando(null);
      }
    });
  };

  const porcentaje = totales.cupos ? Math.round((totales.confirmadas / totales.cupos) * 100) : 0;

  return (
    <>
      <div className={s.barraNueva}>
        <button type="button" className={s.botonPrincipal} onClick={() => setEditando("nueva")}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nueva invitación
        </button>
      </div>

      <section className={s.totales} aria-label="Resumen">
        <div className={s.total}>
          <span className={s.totalNum}>
            {totales.confirmadas} <small>de {totales.cupos} lugares</small>
          </span>
          <span className={s.totalEtq}>Personas confirmadas</span>
          <span className={s.progreso} aria-hidden="true">
            <span style={{ width: `${porcentaje}%` }} />
          </span>
        </div>
        <div className={s.total}>
          <span className={s.totalNum}>{invitaciones.length}</span>
          <span className={s.totalEtq}>Invitaciones</span>
        </div>
        <div className={s.total}>
          <span className={s.totalNum}>
            {totales.respondieron} <small>de {invitaciones.length}</small>
          </span>
          <span className={s.totalEtq}>Respondieron</span>
        </div>
        <div className={s.total}>
          <span className={s.totalNum}>{totales.pendientes}</span>
          <span className={s.totalEtq}>Sin responder</span>
        </div>
      </section>

      <div className={s.herramientas}>
        <label className={s.oculto} htmlFor="buscar">
          Buscar invitación
        </label>
        <input
          id="buscar"
          className={s.campo}
          placeholder="Buscar invitación…"
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
        />
        <div className={s.filtros} role="group" aria-label="Filtrar">
          {FILTROS.map(([id, etiqueta]) => (
            <button
              key={id}
              type="button"
              className={`${s.filtro} ${filtro === id ? s.filtroActivo : ""}`}
              aria-pressed={filtro === id}
              onClick={() => setFiltro(id)}
            >
              {etiqueta}
            </button>
          ))}
        </div>
      </div>

      {visibles.length === 0 ? (
        <p className={s.vacio}>
          {invitaciones.length === 0
            ? "Aún no hay invitaciones. Crea la primera con “Nueva invitación”."
            : "No hay invitaciones con ese filtro."}
        </p>
      ) : (
        <ul className={s.lista}>
          <li className={`${s.fila} ${s.filaCabeza}`} aria-hidden="true">
            <span>Invitación</span>
            <span>Respuesta</span>
            <span>Asisten</span>
            <span>Detalles</span>
            <span>Link personal</span>
            <span />
          </li>
          {visibles.map((inv) => {
            const r = inv.respuesta;
            return (
              <li key={inv.id} className={s.fila}>
                <div className={s.filaNombre}>
                  <strong>{inv.nombre}</strong>
                  <span className={s.filaFecha}>
                    {inv.cupos} {inv.cupos === 1 ? "cupo" : "cupos"}
                    {inv.telefono ? ` · ${inv.telefono}` : ""}
                  </span>
                </div>
                <div>
                  <span className={`${s.estado} ${!r ? s.estadoPend : r.asiste ? s.estadoSi : s.estadoNo}`}>
                    {!r ? "Sin responder" : r.asiste ? "Asiste" : "No asiste"}
                  </span>
                  {r && (
                    <span className={s.filaFecha}>
                      {fecha(r.fecha)}
                      {r.porAdmin && <span className={s.porAdmin}> · por ustedes</span>}
                    </span>
                  )}
                </div>
                <div className={s.asisten}>
                  {r ? r.personas : "—"} <small>de {inv.cupos}</small>
                </div>
                <div className={s.detalles}>
                  {r?.nombres && <span>{r.nombres}</span>}
                  {r?.dieta && <span>🍽 {r.dieta}</span>}
                  {r?.cancion && <span>♪ {r.cancion}</span>}
                  {!r?.nombres && !r?.dieta && !r?.cancion && <span className={s.filaFecha}>—</span>}
                </div>
                <div className={s.linkAcciones}>
                  <button
                    type="button"
                    className={`${s.mini} ${copiado === inv.id ? s.miniActivo : ""}`}
                    onClick={() => copiar(inv)}
                  >
                    {copiado === inv.id ? "¡Copiado!" : "Copiar link"}
                  </button>
                  <a className={s.mini} href={wa(inv)} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </div>
                <div className={s.filaFin}>
                  <button
                    type="button"
                    className={`${s.mini} ${!r ? s.miniConfirmar : ""}`}
                    onClick={() => setConfirmando(inv)}
                  >
                    {!r ? "Confirmar" : "Cambiar"}
                  </button>
                  <button type="button" className={s.editar} onClick={() => setEditando(inv)}>
                    Editar
                  </button>
                  <button
                    type="button"
                    className={s.borrar}
                    onClick={() => quitar(inv)}
                    disabled={pendiente && borrando === inv.id}
                  >
                    {borrando === inv.id ? "Borrando…" : "Borrar"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {confirmando && (
        <DialogoAsistencia
          inv={confirmando}
          onCerrar={() => setConfirmando(null)}
          onGuardada={() => {
            router.refresh();
            setConfirmando(null);
          }}
        />
      )}

      {editando && (
        <Dialogo
          inicial={editando === "nueva" ? null : editando}
          origen={origen}
          onCerrar={() => setEditando(null)}
          onGuardada={(inv, nueva) => {
            router.refresh();
            if (nueva) {
              navigator.clipboard?.writeText(link(inv.id)).catch(() => {});
              setCopiado(inv.id);
              window.setTimeout(() => setCopiado(null), 4000);
            }
            setEditando(null);
          }}
        />
      )}
    </>
  );
}

function Dialogo({
  inicial,
  origen,
  onCerrar,
  onGuardada,
}: {
  inicial: Invitacion | null;
  origen: string;
  onCerrar: () => void;
  onGuardada: (inv: Invitacion, nueva: boolean) => void;
}) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? "");
  const [cupos, setCupos] = useState(inicial?.cupos ?? 2);
  const [telefono, setTelefono] = useState(inicial?.telefono ?? "");
  const [error, setError] = useState("");
  const [guardando, iniciar] = useTransition();

  const vista = inicial
    ? `${origen}/i/${inicial.id}`
    : `${origen}/i/${
        nombre
          .normalize("NFD")
          .replace(/[̀-ͯ]/g, "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") || "nombre"
      }-xxxxx`;

  const guardar = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    iniciar(async () => {
      const datos = { nombre, cupos, telefono };
      const r = inicial ? await editarInvitacion(inicial.id, datos) : await crearInvitacion(datos);
      if (r.ok) onGuardada(r.invitacion, !inicial);
      else setError(r.error);
    });
  };

  return (
    <div className={s.fondoDialogo} onClick={onCerrar}>
      <form
        className={s.dialogo}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-dialogo"
        onClick={(e) => e.stopPropagation()}
        onSubmit={guardar}
        onKeyDown={(e) => e.key === "Escape" && onCerrar()}
      >
        <h2 id="titulo-dialogo" className={s.tituloDialogo}>
          {inicial ? "Editar invitación" : "Nueva invitación"}
        </h2>

        <label className={s.etiqueta} htmlFor="d-nombre">
          Nombre en la invitación
        </label>
        <input
          id="d-nombre"
          className={s.campo}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej.: Familia Herrera"
          maxLength={60}
          required
          autoFocus
        />
        <span className={s.ayuda}>Así aparece en el sobre: “Una invitación especial para…”</span>

        <span className={s.etiqueta} id="d-cupos">
          Cupos
        </span>
        <div className={s.contador} role="group" aria-labelledby="d-cupos">
          <button type="button" onClick={() => setCupos((c) => Math.max(1, c - 1))} aria-label="Un cupo menos">
            −
          </button>
          <span aria-live="polite">{cupos}</span>
          <button type="button" onClick={() => setCupos((c) => Math.min(MAX_CUPOS, c + 1))} aria-label="Un cupo más">
            +
          </button>
          <small>{cupos === 1 ? "persona" : "personas"}</small>
        </div>

        <label className={s.etiqueta} htmlFor="d-tel">
          WhatsApp <small>(opcional)</small>
        </label>
        <input
          id="d-tel"
          className={s.campo}
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          placeholder="300 123 4567"
          inputMode="tel"
          autoComplete="off"
        />

        <div className={s.vistaLink}>
          <span>{inicial ? "Link personal" : "Link que se generará"}</span>
          <code>{vista}</code>
        </div>

        {error && <p className={s.error}>{error}</p>}

        <div className={s.dialogoAcciones}>
          <button type="submit" className={s.botonPrincipal} disabled={guardando}>
            {guardando ? "Guardando…" : inicial ? "Guardar cambios" : "Crear y copiar link"}
          </button>
          <button type="button" className={s.botonSec} onClick={onCerrar}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

/** Los novios registran a mano la respuesta de una familia (p. ej. si les confirmaron por teléfono). */
function DialogoAsistencia({
  inv,
  onCerrar,
  onGuardada,
}: {
  inv: Invitacion;
  onCerrar: () => void;
  onGuardada: () => void;
}) {
  const r = inv.respuesta;
  const [estado, setEstado] = useState<Asistencia["estado"]>(!r ? "si" : r.asiste ? "si" : "no");
  const [personas, setPersonas] = useState(r?.asiste ? r.personas : inv.cupos);
  const [nombres, setNombres] = useState(r?.nombres ?? "");
  const [dieta, setDieta] = useState(r?.dieta ?? "");
  const [error, setError] = useState("");
  const [guardando, iniciar] = useTransition();

  const guardar = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    iniciar(async () => {
      const res = await marcarAsistencia(inv.id, { estado, personas, nombres, dieta });
      if (res.ok) onGuardada();
      else setError(res.error);
    });
  };

  const opciones: [Asistencia["estado"], string][] = [
    ["si", "Asisten"],
    ["no", "No asisten"],
    ["pendiente", "Sin responder"],
  ];

  return (
    <div className={s.fondoDialogo} onClick={onCerrar}>
      <form
        className={s.dialogo}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-asistencia"
        onClick={(e) => e.stopPropagation()}
        onSubmit={guardar}
        onKeyDown={(e) => e.key === "Escape" && onCerrar()}
      >
        <h2 id="titulo-asistencia" className={s.tituloDialogo}>
          Asistencia
        </h2>
        <p className={s.ayuda}>
          <strong>{inv.nombre}</strong> · {inv.cupos} {inv.cupos === 1 ? "cupo" : "cupos"}
        </p>

        {r && !r.porAdmin && (
          <p className={s.notaFamilia}>
            La familia respondió el {fecha(r.fecha)}. Si guardas, se reemplaza su respuesta.
          </p>
        )}

        <span className={s.etiqueta} id="a-estado">
          ¿Asisten?
        </span>
        <div className={s.segmentos} role="group" aria-labelledby="a-estado">
          {opciones.map(([id, txt]) => (
            <button
              key={id}
              type="button"
              className={`${s.segmento} ${estado === id ? s.segmentoActivo : ""}`}
              aria-pressed={estado === id}
              onClick={() => setEstado(id)}
            >
              {txt}
            </button>
          ))}
        </div>

        {estado === "si" && (
          <>
            <span className={s.etiqueta} id="a-personas">
              ¿Cuántas personas?
            </span>
            <div className={s.contador} role="group" aria-labelledby="a-personas">
              <button type="button" onClick={() => setPersonas((n) => Math.max(1, n - 1))} aria-label="Una persona menos">
                −
              </button>
              <span aria-live="polite">{personas}</span>
              <button
                type="button"
                onClick={() => setPersonas((n) => Math.min(inv.cupos, n + 1))}
                aria-label="Una persona más"
              >
                +
              </button>
              <small>de {inv.cupos}</small>
            </div>

            <label className={s.etiqueta} htmlFor="a-nombres">
              Nombres <small>(opcional)</small>
            </label>
            <input
              id="a-nombres"
              className={s.campo}
              value={nombres}
              onChange={(e) => setNombres(e.target.value)}
              placeholder="Ej.: Luis, Ana, Sofía"
              maxLength={300}
            />

            <label className={s.etiqueta} htmlFor="a-dieta">
              Restricciones alimentarias <small>(opcional)</small>
            </label>
            <input
              id="a-dieta"
              className={s.campo}
              value={dieta}
              onChange={(e) => setDieta(e.target.value)}
              placeholder="Ej.: vegetariano"
              maxLength={200}
            />
          </>
        )}

        {estado === "pendiente" && r && (
          <p className={s.ayuda}>Se borrará la respuesta y la familia podrá confirmar desde su link.</p>
        )}

        {error && <p className={s.error}>{error}</p>}

        <div className={s.dialogoAcciones}>
          <button type="submit" className={s.botonPrincipal} disabled={guardando}>
            {guardando ? "Guardando…" : "Guardar"}
          </button>
          <button type="button" className={s.botonSec} onClick={onCerrar}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
