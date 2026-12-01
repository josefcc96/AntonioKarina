/* eslint-disable @next/next/no-img-element */
import { boda } from "@/config/boda";
import type { Respuesta } from "@/lib/almacen";
import { Aparecer } from "./Aparecer";
import { BotonFlotante } from "./BotonFlotante";
import { CuentaRegresiva, DiasRestantes } from "./CuentaRegresiva";
import { Deco } from "./Flores";
import {
  IcoAbanico,
  IcoAnillos,
  IcoBaile,
  IcoBrindis,
  IcoCena,
  IcoCopas,
  IcoFiesta,
  IcoLuna,
  IcoCalendario,
  IcoExterno,
  IcoFlecha,
  IcoPersonas,
  IcoPiedra,
  IcoPin,
  IcoSobre,
  IcoSol,
} from "./Iconos";
import { DiscoMusica, MusicaProvider } from "./Musica";
import { Rsvp } from "./Rsvp";
import { Sobre } from "./Sobre";

/** Lo que la página necesita de una invitación personal (sin datos privados). */
export type InvitacionPublica = { id: string; nombre: string; cupos: number; respuesta: Respuesta | null };

const lugares = (n: number) => `${n} ${n === 1 ? "lugar" : "lugares"}`;

const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** Fecha de la boda en hora de Colombia. */
function fechaBoda() {
  const d = new Date(new Date(boda.fechaISO).getTime() - 5 * 3600 * 1000);
  const dd = d.getUTCDate();
  const mm = d.getUTCMonth();
  const aa = d.getUTCFullYear();
  return {
    dia: DIAS[d.getUTCDay()],
    larga: `${DIAS[d.getUTCDay()]} ${dd} de ${MESES[mm]} de ${aa}`,
    corta: `${dd} · ${mm + 1} · ${aa}`,
  };
}

const mapaEmbed = ([lat, lng]: [number, number]) => `https://www.google.com/maps?q=${lat},${lng}&z=17&output=embed`;

const ICONOS = { sol: IcoSol, piedra: IcoPiedra, abanico: IcoAbanico };
const ICONOS_ITINERARIO = {
  anillos: IcoAnillos,
  copas: IcoCopas,
  brindis: IcoBrindis,
  cena: IcoCena,
  baile: IcoBaile,
  fiesta: IcoFiesta,
  luna: IcoLuna,
};

export function Invitacion({ inv }: { inv: InvitacionPublica | null }) {
  const f = fechaBoda();
  const hayHistoria = Boolean(boda.historia.texto) || boda.fotos.length > 0;
  const tituloHistoria = boda.historia.texto ? "Nuestra historia" : "Nosotros";
  const nav: [string, string][] = [
    ...(hayHistoria ? ([["#historia", tituloHistoria]] as [string, string][]) : []),
    ["#dia", "El día"],
    ["#ubicacion", "Ubicación"],
    ["#vestimenta", "Vestimenta"],
    ["#regalos", "Regalos"],
  ];

  return (
    <MusicaProvider src={boda.musica} youtube={boda.musicaYoutube}>
      <Sobre
        para={inv?.nombre ?? null}
        cupos={inv?.cupos ?? null}
        iniciales={boda.iniciales}
        pie={`${boda.novio} & ${boda.novia} · ${f.corta}`}
      />

      <header className="barra">
        <a href="#inicio" className="barra__marca" aria-label="Inicio">
          {boda.iniciales.novio} &amp; {boda.iniciales.novia}
        </a>
        <nav aria-label="Secciones" className="barra__nav">
          {nav.map(([href, txt]) => (
            <a key={href} href={href}>
              {txt}
            </a>
          ))}
        </nav>
        <a href="#rsvp" className="boton boton--oliva">
          Confirmar asistencia
        </a>
      </header>

      <main>
        {/* ---------- Portada ---------- */}
        <section id="inicio" className="portada">
          <div className="portada__arte">
            <DiasRestantes fechaISO={boda.fechaISO} className="portada__faltan solo-movil" />
            <div className="portada__sobre solo-web" aria-hidden="true">
              <span className="portada__sobre-fondo" />
              <span className="portada__sobre-forro" />
              <span className="portada__sobre-frente" />
            </div>
            <Deco img="lirios" className="portada__lirios" prioridad />
            <Deco img="ovalo" className="portada__ovalo" prioridad />
            <Deco img="follaje" className="portada__follaje" prioridad />
            <div className="portada__disco">
              <DiscoMusica />
            </div>
            <div className="portada__texto">
              <p className="versal portada__honor">Tenemos el honor de invitarte a nuestra boda</p>
              <h1 className="portada__nombres">
                <span>{boda.novio}</span>
                <span className="portada__y">y</span>
                <span>{boda.novia}</span>
              </h1>
              <div className="solo-movil portada__fecha-movil">
                <span className="separador" />
                <p className="portada__fecha">{f.corta}</p>
                <p className="versal">Mompox · Bolívar</p>
              </div>
            </div>
          </div>

          <div className="portada__tarjeta">
            {inv && (
              <span className="pastilla">
                <IcoPersonas size={16} />
                {inv.nombre} · <strong>{lugares(inv.cupos)} reservados</strong>
              </span>
            )}
            <div className="solo-web portada__cuando">
              <p className="versal">{f.dia}</p>
              <p className="portada__fecha-grande">{f.corta}</p>
              <p className="portada__lugar">{boda.lugar.replace(" Bolívar", ", Bolívar").replace(", Colombia", " · Colombia")}</p>
            </div>
            <div className="eventos">
              <div className="evento evento--oliva">
                <span className="versal">Ceremonia</span>
                <span className="evento__hora">{boda.ceremonia.hora}</span>
                <span>{boda.ceremonia.lugar}</span>
              </div>
              <div className="evento">
                <span className="versal">Recepción</span>
                <span className="evento__hora">{boda.recepcion.hora}</span>
                <span>{boda.recepcion.lugar}</span>
              </div>
            </div>
            <div className="solo-web">
              <CuentaRegresiva fechaISO={boda.fechaISO} />
            </div>
            <div className="botones">
              <a href="#rsvp" className="boton boton--oliva boton--grande">
                Confirmar asistencia
              </a>
              <a href="/calendario.ics" className="boton boton--linea boton--grande">
                <IcoCalendario size={18} />
                Agregar al calendario
              </a>
            </div>
          </div>

          <a href={hayHistoria ? "#historia" : "#dia"} className="portada__desliza solo-movil">
            Desliza
            <IcoFlecha />
          </a>
        </section>

        {/* ---------- Nuestra historia ---------- */}
        {hayHistoria && (
          <section id="historia" className="seccion historia">
            <Deco img="follaje" className="historia__follaje" />
            <Aparecer className="historia__contenido">
              <div className="historia__texto">
                <h2 className="titulo">{tituloHistoria}</h2>
                <p className="historia__parrafo">{boda.historia.texto ?? "Algunos de nuestros momentos favoritos juntos."}</p>
                <div className="separador solo-web" />
                <p className="historia__firma solo-web">
                  {boda.novio} &amp; {boda.novia}
                </p>
              </div>
              <div className="historia__fotos">
                {boda.fotos.slice(0, 3).map((foto, i) => (
                  <figure key={foto.src} className={`polaroid polaroid--${i + 1}`}>
                    <img
                      src={foto.src}
                      alt={foto.pie || `${boda.novio} y ${boda.novia}`}
                      loading="lazy"
                      decoding="async"
                      style={foto.enfoque ? { objectPosition: foto.enfoque } : undefined}
                    />
                    {foto.pie && <figcaption>{foto.pie}</figcaption>}
                  </figure>
                ))}
              </div>
            </Aparecer>
          </section>
        )}

        {/* ---------- El gran día ---------- */}
        <section id="dia" className="seccion dia">
          <Deco img="follaje" className="dia__follaje solo-web" />
          <Deco img="lirios" className="dia__lirios solo-web" />
          <Aparecer>
            <header className="seccion__cabeza">
              <h2 className="titulo">El gran día</h2>
              <p className="seccion__sub">{f.larga}</p>
            </header>
            <ol className="linea-tiempo">
              {[
                { ...boda.ceremonia, nombre: "Ceremonia", oscura: false },
                { ...boda.recepcion, nombre: "Recepción", oscura: true },
              ].map((e) => (
                <li key={e.nombre} className="linea-tiempo__item">
                  <div className={`momento ${e.oscura ? "momento--oliva" : "papel"}`}>
                    <span className="momento__hora">{e.hora}</span>
                    <span className="momento__nombre">{e.nombre}</span>
                    <span className="momento__lugar">{e.lugar}</span>
                    <span className="momento__dir">{e.direccion}</span>
                    <div className="momento__botones">
                      <a href={e.mapa} target="_blank" rel="noopener noreferrer" className={`boton ${e.oscura ? "boton--marfil" : "boton--oliva"}`}>
                        <IcoPin />
                        Cómo llegar
                      </a>
                      <a href="/calendario.ics" className={`boton ${e.oscura ? "boton--linea-clara" : "boton--linea"}`}>
                        <IcoCalendario />
                        Al calendario
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="itinerario papel">
              <h3 className="itinerario__titulo">Itinerario</h3>
              <ol className="itinerario__lista">
                {boda.itinerario.map((paso) => {
                  const Ico = ICONOS_ITINERARIO[paso.icono];
                  return (
                    <li key={paso.hora} className="itinerario__paso">
                      <span className="itinerario__icono">
                        <Ico />
                      </span>
                      <span className="itinerario__hora">{paso.hora}</span>
                      <span className="itinerario__actividad">
                        {paso.actividad}
                        {paso.detalle && <small>{paso.detalle}</small>}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Aparecer>
        </section>

        {/* ---------- Ubicación ---------- */}
        <section id="ubicacion" className="ubicacion">
          <div className="ubicacion__banda">
            <div className="ubicacion__banda-texto">
              <h2 className="titulo">Ubicación</h2>
              <p className="versal">Mompox · Bolívar</p>
            </div>
          </div>
          <Aparecer className="ubicacion__mapas">
            {[
              { ...boda.ceremonia, etiqueta: "Ceremonia" },
              { ...boda.recepcion, etiqueta: "Recepción" },
            ].map((l) => (
              <article key={l.etiqueta} className="mapa papel">
                <iframe
                  className="mapa__marco"
                  src={mapaEmbed(l.coords)}
                  title={`Mapa: ${l.lugar}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="mapa__info">
                  <div>
                    <span className="versal">
                      {l.etiqueta} · {l.hora}
                    </span>
                    <span className="mapa__lugar">{l.lugar}</span>
                    <span className="mapa__dir">{l.direccion}</span>
                  </div>
                  <a href={l.mapa} target="_blank" rel="noopener noreferrer" className="boton boton--oliva">
                    <IcoExterno />
                    Abrir en Google Maps
                  </a>
                </div>
              </article>
            ))}
          </Aparecer>
        </section>

        {/* ---------- Código de vestimenta ---------- */}
        <section id="vestimenta" className="seccion vestimenta">
          <Deco img="lirios" className="vestimenta__lirios" />
          <Deco img="follaje" className="vestimenta__follaje" />
          <Aparecer className="vestimenta__tarjeta papel">
            <div className="vestimenta__col">
              <h2 className="titulo">Código de vestimenta</h2>
              <p className="vestimenta__tipo">{boda.vestimenta.tipo}</p>
              <div className="vestimenta__quien">
                <div className="cajita">
                  <span className="versal">Caballeros</span>
                  <span>{boda.vestimenta.caballeros}</span>
                </div>
                <div className="cajita">
                  <span className="versal">Damas</span>
                  <span>{boda.vestimenta.damas}</span>
                </div>
              </div>
              <p className="versal vestimenta__rotulo">Paleta sugerida</p>
              <ul className="paleta">
                {boda.vestimenta.paleta.map((p) => (
                  <li key={p.color}>
                    <span className="paleta__color" style={{ background: p.color }} />
                    {p.nombre}
                  </li>
                ))}
              </ul>
            </div>
            <div className="vestimenta__col">
              <div className="reservado">
                <span className="reservado__colores" aria-hidden="true">
                  <span className="reservado__color reservado__color--blanco" />
                  <span className="reservado__color reservado__color--vino" />
                </span>
                <span>{boda.vestimenta.reservado}</span>
              </div>
              <p className="versal vestimenta__rotulo">Para tener en cuenta</p>
              <ul className="consejos">
                {boda.vestimenta.consejos.map((c) => {
                  const Ico = ICONOS[c.icono];
                  return (
                    <li key={c.texto}>
                      <Ico />
                      <span>{c.texto}</span>
                    </li>
                  );
                })}
              </ul>
              {boda.vestimenta.inspiracion && (
                <a href={boda.vestimenta.inspiracion} target="_blank" rel="noopener noreferrer" className="boton boton--linea vestimenta__inspiracion">
                  Ver inspiración
                  <IcoExterno />
                </a>
              )}
            </div>
          </Aparecer>
        </section>

        {/* ---------- Regalos ---------- */}
        <section id="regalos" className="seccion regalos">
          <Aparecer className="regalos__tarjeta papel">
            <Deco img="lirios" className="regalos__lirios" />
            <h2 className="titulo">Regalos</h2>
            <p className="regalos__mensaje">{boda.regalos.mensaje}</p>
            <span className="pastilla pastilla--oliva">
              <IcoSobre />
              {boda.regalos.modalidad}
            </span>
          </Aparecer>
        </section>

        {/* ---------- Confirmación ---------- */}
        <section id="rsvp" className="seccion rsvp">
          <Deco img="lirios" className="rsvp__lirios-fondo solo-web" />
          <div className="rsvp__grid">
            <div className="rsvp__arte solo-web" aria-hidden={!inv}>
              <Deco img="lirios" className="rsvp__lirios" />
              <Deco img="ovalo" className="rsvp__ovalo" />
              <Deco img="follaje" className="rsvp__follaje" />
              <div className="rsvp__saludo">
                {inv ? (
                  <>
                    <p className="versal">Querida</p>
                    <p className="rsvp__para">{inv.nombre}</p>
                    <span className="separador" />
                    <p className="rsvp__cupos-texto">
                      Hemos reservado <strong>{lugares(inv.cupos)}</strong> para ustedes en nuestra boda
                    </p>
                    <span className="rsvp__puntos">
                      {Array.from({ length: Math.min(inv.cupos, 12) }, (_, i) => (
                        <span key={i} />
                      ))}
                    </span>
                  </>
                ) : (
                  <>
                    <p className="versal">Con cariño</p>
                    <p className="rsvp__para">
                      {boda.novio} &amp; {boda.novia}
                    </p>
                    <span className="separador" />
                    <p className="rsvp__cupos-texto">Nos encantaría celebrar este día contigo</p>
                  </>
                )}
              </div>
            </div>
            <Aparecer className="rsvp__tarjeta papel">
              {inv ? (
                <Rsvp
                  id={inv.id}
                  nombre={inv.nombre}
                  cupos={inv.cupos}
                  respuesta={inv.respuesta}
                  fechaLimite={boda.rsvp.fechaLimite}
                  whatsapp={boda.rsvp.whatsapp}
                />
              ) : (
                <div className="rsvp__general">
                  <h2 className="titulo titulo--rsvp">Rsvp</h2>
                  <p>
                    Para confirmar tu asistencia abre el <strong>link personal</strong> que te enviamos por WhatsApp. Allí
                    verás los lugares reservados para ti.
                  </p>
                  <p className="rsvp__limite">{boda.rsvp.fechaLimite}</p>
                </div>
              )}
            </Aparecer>
          </div>
        </section>

        {/* ---------- Cuenta regresiva ---------- */}
        <section id="cuenta" className="cuenta-final">
          <Aparecer className="cuenta-final__contenido">
            <p className="cuenta-final__faltan">Faltan</p>
            <CuentaRegresiva fechaISO={boda.fechaISO} variante="clara" />
            <p className="cuenta-final__para">para nuestro gran día</p>
            <span className="separador separador--claro" />
            <p className="versal">
              {f.dia} {f.corta} · {boda.ceremonia.hora}
            </p>
            <a href="/calendario.ics" className="boton boton--marfil boton--grande">
              <IcoCalendario size={18} />
              Agregar al calendario
            </a>
          </Aparecer>
        </section>
      </main>

      <footer className="pie">
        {boda.novio} &amp; {boda.novia} · {f.corta}
      </footer>

      <BotonFlotante />
    </MusicaProvider>
  );
}
