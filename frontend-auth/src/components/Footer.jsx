import "../styles/footer.css";

export default function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-col">
                    <h2>SENAI</h2>
                    <p>Serviço Nacional de Aprendizagem Industrial — Educação profissional e inovação para a indústria brasileira.</p>
                </div>

                <div className="footer-col">
                    <h3>Links rápidos</h3>
                    <a href="#"><p>Início</p></a>
                    <a href="#"><p>Cursos</p></a>
                    <a href="#"><p>Unidades</p></a>
                    <a href="#"><p>Contato</p></a>
                </div>

                <div className="footer-col">
                    <h3>Redes sociais</h3><br/>

                    <div className="social">

                        <a href="https://www.facebook.com/senaibrasil" target="_blank">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/500px-Facebook_f_logo_%282019%29.svg.png"/>
                            Facebook
                        </a><br/>

                        <a href="https://www.instagram.com/senaibrasil" target="_blank">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/3840px-Instagram_icon.png"/>
                            Instagram
                        </a><br/>

                        <a href="https://www.linkedin.com/school/senaibr/" target="_blank">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/960px-LinkedIn_logo_initials.png"/>
                            LinkedIn
                        </a>

                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                © 2025 SENAI - Serviço Nacional de Aprendizagem Industrial. Todos os direitos reservados.
            </div>

        </footer>
    );
}