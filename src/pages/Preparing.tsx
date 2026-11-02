import { Link } from 'react-router-dom';
export default function Preparing() {
  return <main className="min-h-screen flex items-center justify-center bg-background px-6">
    <div className="max-w-lg text-center space-y-5">
      <p className="text-sm text-muted-foreground">한국AI에듀센터</p>
      <h1 className="text-3xl font-bold">페이지 준비중입니다</h1>
      <p className="text-muted-foreground">더 나은 서비스를 위해 준비하고 있습니다. 이용에 양해 부탁드립니다.</p>
      <p>교육 상담은 <a href="tel:01034902721" className="underline">010-3490-2721</a> 또는 <a href="mailto:jjk2469@naver.com" className="underline">jjk2469@naver.com</a>으로 문의해 주세요.</p>
      <Link className="inline-block rounded-lg bg-primary text-primary-foreground px-6 py-3" to="/">홈으로 돌아가기</Link>
    </div>
  </main>;
}
