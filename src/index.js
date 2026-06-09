// 기본적인 서버 구축 구조
import koa from 'koa'; // koa 모듈
import Router from 'koa-router';  // 주소 관리
import serve from 'koa-static'; // 정적 페이지 관리
import path from 'path'; // 경로 관리 (public 경로)
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url); // file을 URL Path로 변경해주는 mathod
const __dirname = path.dirname(__filename);

const app = new koa();
const router = new Router();

const staticDir = path.join(__dirname, 'public');
app.use(serve(staticDir, { index: false }));

app.use(router.routes()).use(router.allowedMethods());

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`📂 File Explorer running at http://localhost:${PORT}`);
});
