/* eslint-disable @next/next/no-img-element */
import { boda } from "@/config/boda";
import type { Respuesta } from "@/lib/almacen";
import { Aparecer } from "./Aparecer";
import { BotonFlotante } from "./BotonFlotante";
import { CuentaRegresiva, DiasRestantes } from "./CuentaRegresiva";
import { Deco, IMG } from "./Flores";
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
import { BotonTema } from "./Tema";
import { fechaBoda } from "@/lib/fecha";

/** Lo que la página necesita de una invitación personal (sin datos privados). */
export type InvitacionPublica = { id: string; nombre: string; cupos: number; respuesta: Respuesta | null };

const lugares = (n: number) => `${n} ${n === 1 ? "lugar" : "lugares"}`;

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
  const tituloHistoria = boda.historia.titulo;
  const nav: [string, string][] = [
    ...(hayHistoria ? ([["#historia", tituloHistoria]] as [string, string][]) : []),
    ["#dia", "El día"],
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
        <div className="barra__fin">
          <BotonTema />
          {/* Aparece después de pasar la portada (lo controla BotonFlotante). */}
          <a href="#rsvp" className="boton boton--oliva barra__confirmar">
            Confirmar asistencia
          </a>
        </div>
      </header>

      <main>
        {/* ---------- Portada ---------- */}
        <section id="inicio" className="portada">
          <BotonTema className="tema--portada solo-movil" />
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
                {(boda.historia.texto ?? "Algunos de nuestros momentos favoritos juntos.").split(/\n\s*\n/).map((parrafo) => (
                  <p key={parrafo} className="historia__parrafo">
                    {parrafo}
                  </p>
                ))}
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
                <img src={IMG.bella.src} width={IMG.bella.width} height={IMG.bella.height} alt="Bella" className="historia__bella" loading="lazy" decoding="async" draggable={false} />
              </div>
            </Aparecer>
          </section>
        )}

        {/* ---------- El gran día ---------- */}
        <section id="dia" className="seccion dia">
          <Aparecer>
            <div className="dia__lugares">
              <header className="seccion__cabeza">
                <h2 className="titulo">El gran día</h2>
                <p className="seccion__sub">{f.larga}</p>
              </header>
              <div className="dia__tarjetas">
                {/* Acuarela de la iglesia, atenuada, de fondo de la ceremonia y la recepción. */}
                <Deco img="iglesia" className="dia__iglesia" />
                <ol className="linea-tiempo">
                  {[
                    { ...boda.ceremonia, nombre: "Ceremonia", oscura: false },
                    { ...boda.recepcion, nombre: "Recepción", oscura: true },
                  ].map((e) => (
                    <li key={e.nombre} className="linea-tiempo__item">
                      <article className={`momento ${e.oscura ? "momento--oliva" : "papel"}`}>
                        <a href={e.mapa} target="_blank" rel="noopener noreferrer" className="momento__mapa" aria-label={`Abrir ${e.lugar} en Google Maps`}>
                          <iframe src={mapaEmbed(e.coords)} title={`Mapa: ${e.lugar}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={-1} />
                        </a>
                        <div className="momento__cuerpo">
                          <span className="momento__hora">{e.hora}</span>
                          <span className="momento__nombre">{e.nombre}</span>
                          <span className="momento__lugar">{e.lugar}</span>
                          <span className="momento__dir">{e.direccion}</span>
                          <div className="momento__botones">
                            <a href={e.mapa} target="_blank" rel="noopener noreferrer" className={`boton ${e.oscura ? "boton--marfil" : "boton--oliva"}`}>
                              <IcoPin />
                              Cómo llegar
                            </a>
                          </div>
                        </div>
                      </article>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="itinerario">
              <h3 className="itinerario__titulo">Itinerario</h3>
              <ol className="itinerario__lista">
                {boda.itinerario.map((paso, i) => {
                  const Ico = ICONOS_ITINERARIO[paso.icono];
                  return (
                    <li key={paso.hora} className="itinerario__paso">
                      {/* Anturios de fondo, entre el 3.º y el 4.º momento (brindis y cena). */}
                      {i === 2 && <Deco img="anturios" className="itinerario__anturios" />}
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

        {/* ---------- Código de vestimenta ---------- */}
        <section id="vestimenta" className="seccion vestimenta">
          <Aparecer className="vestimenta__contenido">
            <div className="vestimenta__col">
              <header className="seccion__cabeza">
                <h2 className="titulo">Código de vestimenta</h2>
                <p className="vestimenta__tipo">{boda.vestimenta.tipo}</p>
              </header>
              {/* Dama y caballero: cada uno sobre su columna de la tabla de abajo. */}
              <div className="vestimenta__figuras" aria-hidden="true">
                <span className="vestimenta__figura vestimenta__figura--dama">
                  <Deco img="dama" />
                </span>
                <span className="vestimenta__figura vestimenta__figura--caballero">
                  <Deco img="caballero" />
                </span>
              </div>
              <dl className="vestimenta__quien">
                <div>
                  <dt className="versal">Damas</dt>
                  <dd>{boda.vestimenta.damas}</dd>
                </div>
                <div>
                  <dt className="versal">Caballeros</dt>
                  <dd>{boda.vestimenta.caballeros}</dd>
                </div>
              </dl>
              <p className="versal vestimenta__rotulo">Paleta sugerida · tonos pasteles</p>
              <ul className="paleta">
                {boda.vestimenta.paleta.map((p) => (
                  <li key={p.color}>
                    <span className="paleta__color" style={{ background: p.color }} />
                    <span className="paleta__nombre">{p.nombre}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="vestimenta__col">
              <div className="reservado" role="note">
                <span className="reservado__etq">Importante</span>
                <ul className="reservado__lista">
                  {boda.vestimenta.reservados.map((r) => (
                    <li key={r.texto} className="reservado__fila">
                      <span className="reservado__colores" aria-hidden="true">
                        {r.colores.map((c) => (
                          <span key={c} className={`reservado__color reservado__color--${c}`} />
                        ))}
                      </span>
                      <strong>{r.texto}</strong>
                    </li>
                  ))}
                </ul>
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
            </div>
          </Aparecer>
        </section>

        {/* ---------- Regalos ---------- */}
        <section id="regalos" className="seccion regalos">
          <Deco img="lirios" className="regalos__lirios" />
          <Aparecer className="regalos__contenido">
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
          <div className="rsvp__grid">
            <div className="rsvp__arte solo-web" aria-hidden={!inv}>
              <Deco img="lirios" className="rsvp__lirios" />
              <Deco img="ovalo" className="rsvp__ovalo" />
              <Deco img="follaje" className="rsvp__follaje" />
              <div className="rsvp__saludo">
                {inv ? (
                  <>
                    <p className="versal">Con cariño para</p>
                    <p className="rsvp__para">{inv.nombre}</p>
                    <span className="separador" />
                    <p className="rsvp__cupos-texto">
                      Hemos reservado <strong>{lugares(inv.cupos)}</strong> para {inv.cupos === 1 ? "ti" : "ustedes"} en nuestra boda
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
                  <h2 className="titulo titulo--confirmar">Confirmar asistencia</h2>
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
        <img src={IMG.bella.src} width={IMG.bella.width} height={IMG.bella.height} alt="Bella" className="pie__bella" loading="lazy" decoding="async" draggable={false} />
        <p>
          {boda.novio} &amp; {boda.novia} · {f.corta}
        </p>
        <BotonTema conTexto />
      </footer>

      <BotonFlotante />
    </MusicaProvider>
  );
}
