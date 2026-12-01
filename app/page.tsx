import { boda } from "@/config/boda";
import { Aparecer } from "@/components/Aparecer";
import { CuentaRegresiva } from "@/components/CuentaRegresiva";
import { Encaje } from "@/components/Encaje";
import { Lirio, Ramo } from "@/components/Flores";
import { DiscoMusica, MusicaProvider } from "@/components/Musica";
import { Rsvp } from "@/components/Rsvp";
import { Sobre } from "@/components/Sobre";

function Boleto({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`boleto ${className}`}>
      <div className="boleto__marco" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="boleto__contenido">{children}</div>
    </div>
  );
}

function Polaroid({ src, alt, giro, iniciales }: { src: string | null; alt: string; giro: number; iniciales: string }) {
  return (
    <figure className="polaroid" style={{ transform: `rotate(${giro}deg)` }}>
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

function SobreDecorativo({ className = "" }: { className?: string }) {
  return (
    <div className={`sobre-deco ${className}`} aria-hidden="true">
      <span className="sobre-deco__solapa" />
    </div>
  );
}

export default function Inicio() {
  const { novio, novia, iniciales } = boda;
  const monograma = `${iniciales.novio} & ${iniciales.novia}`;

  return (
    <MusicaProvider src={boda.musica}>
      <Sobre novio={novio} novia={novia} iniciales={iniciales} />

      <main className="pagina">
        {/* Portada */}
        <section className="portada">
          <div className="portada__sobre" aria-hidden="true">
            <div className="portada__forro">
              <Lirio id="forro-1" className="portada__lirio portada__lirio--1" />
              <Lirio id="forro-2" className="portada__lirio portada__lirio--2" />
            </div>
            <span className="portada__sobre-solapa" />
            <span className="portada__sello">{monograma}</span>
          </div>

          <div className="portada__oval">
            <Ramo id="ramo-portada" className="portada__ramo" />
            <Encaje>
              <p className="pequena">Tenemos el honor de invitarte a nuestra boda</p>
              <h1 className="nombres">
                <span className="guion">{novio}</span>
                <span className="nombres__y">y</span>
                <span className="guion">{novia}</span>
              </h1>
              <span className="separador" aria-hidden="true" />
              <p className="fecha">{boda.fechaTexto}</p>
              <p className="pequena">{boda.lugar}</p>
            </Encaje>
            <div className="portada__disco">
              <DiscoMusica />
            </div>
          </div>
        </section>

        {/* Ceremonia y recepción */}
        <Aparecer className="bloque bloque--derecha">
          <Boleto className="boleto--eventos">
            <h2 className="guion titulo-seccion">Ceremonia</h2>
            <p className="caps">{boda.ceremonia.lugar}</p>
            <p className="caps caps--suave">{boda.ceremonia.direccion}</p>
            <a className="boton" href={boda.ceremonia.mapa} target="_blank" rel="noopener noreferrer">
              Ubicación
            </a>
            <p className="caps">Hora: {boda.ceremonia.hora}</p>

            <span className="separador separador--claro" aria-hidden="true" />

            <h2 className="guion titulo-seccion">Recepción</h2>
            <p className="caps">{boda.recepcion.lugar}</p>
            <p className="caps caps--suave">{boda.recepcion.direccion}</p>
            <a className="boton" href={boda.recepcion.mapa} target="_blank" rel="noopener noreferrer">
              Ubicación
            </a>
            <p className="caps">Hora: {boda.recepcion.hora}</p>
          </Boleto>
        </Aparecer>

        {/* Código de vestimenta */}
        <Aparecer className="bloque vestimenta">
          <Ramo id="ramo-vestimenta" variante="b" className="vestimenta__ramo" />
          <div className="tarjeta">
            <h2 className="guion titulo-seccion titulo-seccion--oscuro">Código de vestimenta</h2>
            <p className="caps caps--fuerte">{boda.vestimenta.tipo}</p>
            {boda.vestimenta.detalle.map((d) => (
              <p className="caps" key={d}>
                {d}
              </p>
            ))}
            <div className="paleta" role="list" aria-label="Colores sugeridos">
              {boda.vestimenta.paleta.map((c) => (
                <span key={c} role="listitem" className="paleta__color" style={{ background: c }} />
              ))}
            </div>
            <p className="caps caps--suave">{boda.vestimenta.reservado}</p>
            {boda.vestimenta.inspiracion && (
              <a
                className="boton boton--oscuro"
                href={boda.vestimenta.inspiracion}
                target="_blank"
                rel="noopener noreferrer"
              >
                Inspiración
              </a>
            )}
          </div>
          <div className="vestimenta__fotos">
            <Polaroid src={boda.fotos.polaroid1} alt={`${novio} y ${novia}`} giro={14} iniciales={monograma} />
            <Polaroid src={boda.fotos.polaroid2} alt={`${novio} y ${novia}`} giro={-8} iniciales={monograma} />
          </div>
        </Aparecer>

        {/* Regalos */}
        <Aparecer className="bloque regalos">
          <SobreDecorativo className="regalos__sobre" />
          <Ramo id="ramo-regalos" variante="b" className="regalos__ramo" />
          <Boleto className="boleto--regalos">
            <h2 className="guion titulo-seccion">Regalos</h2>
            <p className="caps">{boda.regalos.mensaje}</p>
            <span className="boton boton--estatico">{boda.regalos.modalidad}</span>
          </Boleto>
        </Aparecer>

        {/* RSVP */}
        <Aparecer className="bloque rsvp">
          <div className="rsvp__sobre">
            <div className="rsvp__carta">
              <h2 className="guion rsvp__titulo">Rsvp</h2>
              <div className="rsvp__panel">
                <Rsvp
                  whatsapp={boda.rsvp.whatsapp}
                  novio={novio}
                  novia={novia}
                  fechaLimite={boda.rsvp.fechaLimite}
                />
              </div>
            </div>
            <span className="rsvp__solapa-izq" aria-hidden="true" />
            <span className="rsvp__solapa-der" aria-hidden="true" />
          </div>
        </Aparecer>

        {/* Cuenta regresiva */}
        <section className="final">
          <div className="final__flores" aria-hidden="true">
            <Lirio id="final-1" className="final__lirio final__lirio--1" />
            <Lirio id="final-2" className="final__lirio final__lirio--2" />
            <Lirio id="final-3" className="final__lirio final__lirio--3" />
          </div>
          <div className="final__contenido">
            <h2 className="guion final__titulo">Faltan</h2>
            <CuentaRegresiva fechaISO={boda.fechaISO} />
            <p className="caps final__sub">Para nuestro gran día</p>
            <p className="guion final__firma">
              {novio} &amp; {novia}
            </p>
          </div>
        </section>
      </main>
    </MusicaProvider>
  );
}
