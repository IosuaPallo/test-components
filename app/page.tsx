'use client';

import Image from "next/image";
import Header from "./components/Header";
import LoginButton from "./components/LoginButton";
import styles from "./page.module.css";

export default function Home() {
  const handleLogin = async () => {
    console.log('Login clicked');
  };

  return (
    <>
      <Header />
      <div className={styles.page}>
        <main className={styles.main}>
          <Image
            className={styles.logo}
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <div className={styles.intro}>
            <h1>Wallet Dropdown Demo</h1>
            <p>
              Click your HeroTag in the header to see your wallet dropdown. This component is ready to be integrated with mx-sdk-dapp and mx-sdk-core for real wallet data.
            </p>
          </div>
          <LoginButton onClick={handleLogin} label="DeFi Wallet" />
          <div className={styles.ctas}>
            <a
              className={styles.primary}
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className={styles.logo}
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
              Deploy Now
            </a>
            <a
              className={styles.secondary}
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          </div>
        </main>
      </div>
    </>
  );
}
