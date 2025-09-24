
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <script
          src="https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.flat,Array.prototype.flatMap,Object.fromEntries,Object.hasOwn,String.prototype.trimStart,String.prototype.trimEnd,Math.trunc"
          defer
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
