import { boda } from "@/config/boda";
import { Aparecer } from "@/components/Aparecer";
import { CuentaRegresiva } from "@/components/CuentaRegresiva";
import { Deco } from "@/components/Flores";
import { DiscoMusica, MusicaProvider } from "@/components/Musica";
import { Rsvp } from "@/components/Rsvp";
import { Sobre } from "@/components/Sobre";

/*
 * La página reproduce el collage de la plantilla de Canva.
 * Todas las medidas están en "cqw" (1% del ancho del lienzo), así el diseño
 * se ve idéntico en cualquier pantalla y solo cambia de escala.
 */

function Boleto({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`boleto ${className}`}>
      <div className="boleto__papel">
        <div className="boleto__marco" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="boleto__contenido">{children}</div>
      </div>
    </div>
  );
}

function Polaroid({ src, alt, className, iniciales }: { src: string | null; alt: string; className: string; iniciales: string }) {
  return (
    <figure className={`polaroid ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <div className="polaroid__vacio" aria-hidden="true">
          <span>{iniciales}</span>
        </div>
      )}
    </figure>
  );
}

export default function Inicio() {
  const { novio, novia, iniciales } = boda;
  const monograma = `${iniciales.novio} & ${iniciales.novia}`;
  const [ciudad, ...pais] = boda.lugar.split(", ");

  return (
    <MusicaProvider src={boda.musica}>
      <Sobre novio={novio} novia={novia} iniciales={iniciales} />

      <main className="lienzo">
        {/* ---------- Portada ---------- */}
        <section className="seccion portada" aria-label="Invitación">
          <div className="sobre-abierto portada__sobre" aria-hidden="true">
            <span className="sobre-abierto__fondo" />
            <span className="sobre-abierto__forro">
              <Deco img="liriosFondo" prioridad />
            </span>
            <span className="sobre-abierto__frente" />
            <span className="sobre-abierto__sello">
              {iniciales.novio}
              <em>{iniciales.novia}</em>
            </span>
          </div>

          <Deco img="lirios" className="portada__lirios" prioridad />
          <Deco img="ovalo" className="portada__ovalo" prioridad />
          <Deco img="follaje" className="portada__follaje" prioridad />

          <div className="portada__texto">
            <p className="versal">
              Tenemos el honor de
              <br />
              invitarte a nuestra boda
            </p>
            <h1 className="nombres">
              <span>{novio} Y</span>
              <span className="nombres__novia">{novia}</span>
            </h1>
            <p className="fecha">{boda.fechaTexto}</p>
            <p className="versal portada__lugar">
              {ciudad}
              {pais.length > 0 && (
                <>
                  ,<br />
                  {pais.join(", ")}
                </>
              )}
            </p>
          </div>

          <div className="portada__disco">
            <DiscoMusica />
          </div>

          <Boleto className="portada__boleto">
            <h2 className="guion boleto__titulo">Ceremonia</h2>
            <p className="caps">{boda.ceremonia.lugar}</p>
            <a className="pildora" href={boda.ceremonia.mapa} target="_blank" rel="noopener noreferrer">
              Ubicación
            </a>
            <p className="caps">Hora: {boda.ceremonia.hora}</p>

            <h2 className="guion boleto__titulo boleto__titulo--2">Recepción</h2>
            <p className="caps">{boda.recepcion.lugar}</p>
            <p className="caps">{boda.recepcion.direccion}</p>
            <a className="pildora" href={boda.recepcion.mapa} target="_blank" rel="noopener noreferrer">
              Ubicación
            </a>
            <p className="caps">Hora: {boda.recepcion.hora}</p>
          </Boleto>
        </section>

        {/* ---------- Código de vestimenta ---------- */}
        <Aparecer className="seccion vestimenta">
          <Deco img="lirios" className="vestimenta__lirios" />
          <Deco img="follaje" className="vestimenta__follaje" />
          <div className="papel vestimenta__tarjeta">
            <h2 className="guion vestimenta__titulo">Código de Vestimenta</h2>
            <p className="versal versal--oscuro">{boda.vestimenta.tipo}</p>
            {boda.vestimenta.detalle.map((d) => (
              <p className="versal versal--oscuro" key={d}>
                {d}
              </p>
            ))}
            <div className="paleta" role="list" aria-label="Colores sugeridos">
              {boda.vestimenta.paleta.map((c) => (
                <span key={c} role="listitem" className="paleta__color" style={{ background: c }} />
              ))}
            </div>
            <p className="versal versal--oscuro vestimenta__reservado">{boda.vestimenta.reservado}</p>
            {boda.vestimenta.inspiracion && (
              <a
                className="pildora pildora--oscura"
                href={boda.vestimenta.inspiracion}
                target="_blank"
                rel="noopener noreferrer"
              >
                Inspiración
              </a>
            )}
          </div>
          <Polaroid
            src={boda.fotos.polaroid1}
            alt={`${novio} y ${novia}`}
            className="vestimenta__foto1"
            iniciales={monograma}
          />
          <Polaroid
            src={boda.fotos.polaroid2}
            alt={`${novio} y ${novia}`}
            className="vestimenta__foto2"
            iniciales={monograma}
          />
        </Aparecer>

        {/* ---------- Regalos ---------- */}
        <Aparecer className="seccion regalos">
          <div className="sobre-cerrado regalos__sobre" aria-hidden="true" />
          <Deco img="follaje" className="regalos__follaje" />
          <Deco img="lirios" className="regalos__lirios" />
          <Boleto className="regalos__boleto">
            <h2 className="guion boleto__titulo">Regalos</h2>
            <p className="caps">{boda.regalos.mensaje}</p>
            <span className="pildora pildora--estatica">{boda.regalos.modalidad}</span>
          </Boleto>
        </Aparecer>

        {/* ---------- RSVP ---------- */}
        <Aparecer className="seccion rsvp">
          <div className="rsvp__sobre" aria-hidden="true">
            <span className="rsvp__forro">
              <Deco img="liriosFondo" />
            </span>
            <span className="rsvp__frente" />
          </div>
          <div className="papel rsvp__tarjeta">
            <h2 className="guion rsvp__titulo">Rsvp</h2>
            <Rsvp
              whatsapp={boda.rsvp.whatsapp}
              novio={novio}
              novia={novia}
              fechaLimite={boda.rsvp.fechaLimite}
              maxPersonas={boda.rsvp.maxPersonas}
            />
          </div>
        </Aparecer>

        {/* ---------- Cuenta regresiva ---------- */}
        <section className="seccion final" aria-label="Cuenta regresiva">
          <Deco img="liriosFondo" className="final__fondo" />
          <div className="final__contenido">
            <h2 className="guion final__titulo">Faltan</h2>
            <CuentaRegresiva fechaISO={boda.fechaISO} />
            <p className="final__sub">
              Para
              <br />
              nuestro
              <br />
              gran día
            </p>
          </div>
        </section>
      </main>
    </MusicaProvider>
  );
}
