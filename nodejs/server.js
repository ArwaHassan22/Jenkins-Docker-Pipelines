
const http = require('http');

const PORT = 3000;

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blush Studio</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
            min-height: 100vh;
            background: #fff8f5;
            color: #30232a;
            font-family: Arial, sans-serif;
        }

        nav {
            padding: 28px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-family: Georgia, serif;
            font-size: 28px;
            font-weight: bold;
        }

        .logo span { color: #d45d86; }

        nav a {
            text-decoration: none;
            color: #30232a;
            font-size: 13px;
        }

        .hero {
            min-height: 75vh;
            padding: 70px 10%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 50px;
            flex-wrap: wrap;
        }

        .copy { max-width: 520px; }

        .tag {
            color: #c6537d;
            letter-spacing: 3px;
            font-size: 11px;
            font-weight: bold;
        }

        h1 {
            font-family: Georgia, serif;
            font-size: clamp(55px, 8vw, 90px);
            line-height: 1.05;
            margin: 25px 0;
        }

        h1 em {
            color: #d45d86;
            font-weight: normal;
        }

        .copy p {
            color: #82747a;
            line-height: 1.9;
            max-width: 390px;
        }

        .button {
            display: inline-block;
            margin-top: 30px;
            padding: 16px 27px;
            background: #d45d86;
            color: white;
            text-decoration: none;
            font-size: 13px;
        }

        .art {
            width: 330px;
            height: 390px;
            background: #f2b8c9;
            display: grid;
            place-items: center;
            position: relative;
            overflow: hidden;
        }

        .art::before, .art::after {
            content: "";
            position: absolute;
            width: 230px;
            height: 230px;
            border: 1px solid white;
            border-radius: 50%;
        }

        .art::after { transform: scaleX(.6) rotate(60deg); }

        .symbol {
            font-size: 125px;
            color: white;
            z-index: 1;
        }

        footer {
            padding: 25px 8%;
            border-top: 1px solid #eee2e3;
            color: #82747a;
            font-size: 11px;
            text-align: center;
        }

        @media(max-width: 700px) {
            .hero { padding: 45px 8%; }
            .art { width: 100%; height: 300px; }
        }
    </style>
</head>
<body>
    <nav>
        <div class="logo">blush<span>.</span></div>
        <a href="#about">A CREATIVE LITTLE WORLD ↗</a>
    </nav>

    <main class="hero" id="about">
        <div class="copy">
            <div class="tag">CREATIVITY HAS A NEW ADDRESS</div>
            <h1>Ideas in<br><em>full bloom.</em></h1>
            <p>
                A playful space where imagination meets thoughtful design.
                We believe the smallest details can make the biggest difference.
            </p>
            <a class="button" href="#about">Explore our world ↗</a>
        </div>

        <div class="art">
            <div class="symbol">✳</div>
        </div>
    </main>

    <footer>
        MADE FOR THE LOVE OF CREATION · BLUSH STUDIO 2026
    </footer>
</body>
</html>
`;

const server = http.createServer((req, res) => {
    if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ status: 'healthy' }));
    }

    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        return res.end(html);
    }

    res.writeHead(404);
    res.end('Page Not Found');
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Blush Studio running on port ${PORT}`);
});
