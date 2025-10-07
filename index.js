// pages/index.js  (veya src/pages/index.js)
export async function getServerSideProps() {
  return {
    redirect: {
      destination: '/tools/tool1.html',
      permanent: false,
    },
  };
}

export default function Home() {
  return null;
}
