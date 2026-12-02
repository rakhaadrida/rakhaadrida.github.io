import "./Hero.css";
import Button from "../../../components/Button/Button";
import HeroImage from "../../../assets/images/landing/hero-image.jpeg";
import GithubIcon from "../../../assets/icons/github.png";
import LinkedInIcon from "../../../assets/icons/linkedin.png";
import WordpressIcon from "../../../assets/icons/wordpress.png";

interface HeroProps {
    refProjects: React.RefObject<HTMLDivElement | null>;
}

const Hero = (props: HeroProps) => {
    function showProjects() {
        window.scrollTo({
            top: props.refProjects.current
                ? props.refProjects.current?.offsetTop - 30
                : 0,
            behavior: "smooth",
        });
    }

    return (
        <>
            <header>
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-sm-8 mt-md-n5">
                            <div className="title-text">
                                <div className="hero-greeting">
                                    <span className="greeting-text">
                                        Hi, I'm
                                    </span>
                                    <span className="hero-name">
                                        Rakha Adrida Bagaspati
                                    </span>
                                </div>
                                <div className="hero-intro">
                                    <span className="intro-label">
                                        Full Stack Developer
                                    </span>
                                </div>
                                <h1 className="hero-headline">
                                    Building scalable applications that solve
                                    real problems
                                </h1>
                                <p className="hero-description">
                                    Backend engineer with 5+ years of
                                    experience. Delivered 22 projects, including
                                    building REST APIs, third-party API
                                    integrations, legacy system migrations, and
                                    Ubuntu/DigitalOcean deployment
                                </p>
                            </div>
                            <div className="hero-cta">
                                <Button
                                    type="link"
                                    href="https://drive.google.com/file/d/1nvEinzo0VszSQcaHfK1Jocs-keMdxSOW/view?usp=sharing"
                                    target="_blank"
                                    className="btn btn-primary"
                                    aria-label="Download Resume"
                                    isExternal
                                >
                                    <span className="btn-icon">→</span>
                                    Download Resume
                                </Button>
                                <Button
                                    type="button"
                                    onClick={showProjects}
                                    href=""
                                    className="btn btn-secondary text-white"
                                    aria-label="View my work"
                                >
                                    <span className="btn-icon">↓</span>
                                    View My Work
                                </Button>
                            </div>
                        </div>
                        <div className="col-12 col-sm-4 col-md-4 hero-image-section">
                            <div className="pic-avatar">
                                <img
                                    src={HeroImage}
                                    alt="Rakha Adrida Bagaspati - Full Stack Developer"
                                    className="img-fluid rounded image-rounded float-right mb-md-4"
                                />
                                <div className="socmed mt-md-6">
                                    <Button
                                        type="link"
                                        href="https://github.com/rakhaadrida"
                                        target="_blank"
                                        title="GitHub"
                                        rel="noopener noreferrer"
                                        isExternal
                                    >
                                        <img
                                            src={GithubIcon}
                                            alt="GitHub Profile"
                                            className="img-fluid"
                                        />
                                    </Button>
                                    <Button
                                        type="link"
                                        href="https://www.linkedin.com/in/rakhaadrida/"
                                        target="_blank"
                                        title="LinkedIn"
                                        rel="noopener noreferrer"
                                        isExternal
                                    >
                                        <img
                                            src={LinkedInIcon}
                                            alt="LinkedIn Profile"
                                            className="img-fluid"
                                        />
                                    </Button>
                                    <Button
                                        type="link"
                                        href="https://godenzone.wordpress.com/"
                                        target="_blank"
                                        title="Wordpress"
                                        rel="noopener noreferrer"
                                        isExternal
                                    >
                                        <img
                                            src={WordpressIcon}
                                            alt="Wordpress"
                                            className="img-fluid"
                                        />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Hero;
