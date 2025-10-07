// app/page.js
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/tools/tool1.html');
}
