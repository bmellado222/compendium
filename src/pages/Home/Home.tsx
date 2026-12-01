import styles from './Home.module.css'
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Banner from "../../components/Banner/Banner";
import Card from "../../components/Card/Card";
//import Compendium from "../../components/Compendium/Compendium";
import projectInformation from '../../assets/projectInformation.json';
import { useEffect, useRef, useState } from "react";

async function copyText(text: string): Promise<void> {
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
    }
}

const images = import.meta.glob<string>('/src/assets/*', {
    eager: true,
    query: '?url',
    import: 'default',
})

const resolveImage = (path: string) => images[`/${path}`] ?? ''

export default function Home() {

    const [copied, setCopied] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []); // cleanup on unmount

    async function handleCopy(e: React.MouseEvent<HTMLAnchorElement>) {
        e.preventDefault(); // stops href="#" from jumping to the top of the page
        const text = e.currentTarget.dataset.copy ?? "";
        await copyText(text);

        setCopied(true);
        window.clearTimeout(timer.current);            // restart timer on repeat clicks
        timer.current = window.setTimeout(() => setCopied(false), 2000);
    }


    return (
        <>
            <section className={styles.siteHeader}>
                <Header/>
            </section>
            <main className={styles.siteBody}>
                <Banner/>
                <section id="projects" className={styles.projectsHeadline}>
                    <h1 className={styles.projectsTitle}>Projects</h1>
                    <h1 className={styles.projectsTotal}>{projectInformation.length} curated records</h1>
                </section>
                <section className={styles.projectsBody}>
                    {projectInformation.map((p) => (
                        <Card
                            key={p.title}
                            imageSrc={resolveImage(p.image)}
                            imageAlt={p.title}
                            title={p.title}
                            subtitle={p.subtitle}
                            description={p.description}
                            tags={p.stack}
                            linkHref={p.link}
                        />
                    ))}
                </section>
                <section id="contact-info" className={styles.contact}>
                    <h1 className={styles.contactTitle}>CONTACT</h1>
                    <nav className={styles.contactInfo}>
                        <a
                            href="#"
                            className={styles.btn}
                            data-copy="bmellado222@gmail.com"
                            onClick={handleCopy}
                        >
                            bmellado222 [at] gmail (dot) com
                        </a>

                        <div
                            role="status"
                            aria-live="polite"
                            className={`${styles.toast} ${copied ? styles.toastVisible : ""}`}
                        >
                            Email address copied to clipboard!
                        </div>
                        <a href="https://github.com/bmellado222" target="_blank" className={styles.btn}>Github:
                            @bmellado222</a>
                        <a href="" className={styles.btn}>Back to Top</a>
                    </nav>
                </section>
            </main>
            <section className={styles.siteFooter}>
                <Footer/>
            </section>
        </>
    )
}

