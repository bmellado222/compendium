import styles from "../Banner/Banner.module.css";

const images = import.meta.glob<string>('/src/assets/*', {
    eager: true,
    query: '?url',
    import: 'default',
})

const resolveImage = (path: string) => images[`/${path}`] ?? ''

export default function Banner() {
    return (
        <section className={styles.bannerContent}>
            <h1 className={styles.bannerTitle}>Bryan Mellado</h1>
            <h2 className={styles.bannerOccupation}>SOFTWARE ENGINEER | UNDERGRADUATE</h2>
            <p className={styles.bannerAboutMe}>I'm an aspiring software developer and web developer with a Bachelor of Applied Science in
                Computer Technology and Software Development.
                I have experience working with a variety of programming languages and frameworks,
                including Java 17, Python 3.14, C#, JavaScript, React, and Spring Boot. I'm particularly interested in
                building practical software solutions and exploring new technologies. </p>
            <a href="#projects" className={styles.btn}>Explore Projects</a>
            <div className={styles.myFace}>
                <img src={resolveImage("src/assets/personal.png")} alt="My Face"/>
            </div>
        </section>
    )
}