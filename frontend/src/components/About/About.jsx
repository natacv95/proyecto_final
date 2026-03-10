import { AUTHOR_IMAGE } from '../../utils/constants';
import './About.css';

export default function About() {
  return (
    <section className="about">
      <img className="about__image" src={AUTHOR_IMAGE} alt="Autor del proyecto" />
      <div>
        <h2 className="about__title">Acerca del autor</h2>
        <p className="about__text">
          Este bloque describe al autor del proyecto. Aquí debe indicar tu nombre, a qué te dedicas y qué tecnologías de desarrollo conoces.
        </p>
        <p className="about__text">
          También puedes hablar de tu experiencia con Practicum, de lo que aprendiste allí y de cómo puedes ayudar a los clientes potenciales.
        </p>
      </div>
    </section>
  );
}
