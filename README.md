# Demo DevOps & CI/CD (VS Code) – bản đẹp

## Mở demo để trình bày
- Trang đẹp: http://localhost:3000/
- API JSON: http://localhost:3000/health

## Chạy bằng Node (trong VS Code)
```bash
npm install
npm test
npm start
```
Mở: http://localhost:3000/

## Chạy bằng Docker
```bash
docker compose up -d --build
```
Mở: http://localhost:3000/
Dừng:
```bash
docker compose down
```

## CI/CD GitHub Actions
- Workflow: .github/workflows/ci-cd.yml
- CI: lint + test
- CD demo: build image + run container + smoke test /health
