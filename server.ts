import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Data
  const teams = [
    { id: 1, name: "Fortune Barishal", shortName: "FB", city: "Barishal", coach: "Mizanur Rahman Babul", captain: "Tamim Iqbal", homeGround: "Sher-e-Bangla National Cricket Stadium", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/Fortune_Barishal_logo.svg/220px-Fortune_Barishal_logo.svg.png" },
    { id: 2, name: "Comilla Victorians", shortName: "CV", city: "Comilla", coach: "Mohammad Salahuddin", captain: "Litton Das", homeGround: "Sher-e-Bangla National Cricket Stadium", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c1/Comilla_Victorians_logo.svg/220px-Comilla_Victorians_logo.svg.png" },
    { id: 3, name: "Rangpur Riders", shortName: "RR", city: "Rangpur", coach: "Sohail Islam", captain: "Nurul Hasan", homeGround: "Sher-e-Bangla National Cricket Stadium", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6f/Rangpur_Riders_logo.svg/220px-Rangpur_Riders_logo.svg.png" },
    { id: 4, name: "Sylhet Strikers", shortName: "SS", city: "Sylhet", coach: "Rajin Saleh", captain: "Mashrafe Mortaza", homeGround: "Sylhet International Cricket Stadium", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/Sylhet_Strikers_logo.svg/220px-Sylhet_Strikers_logo.svg.png" },
    { id: 5, name: "Chattogram Challengers", shortName: "CC", city: "Chattogram", coach: "Julian Wood", captain: "Shuvagata Hom", homeGround: "Zohur Ahmed Chowdhury Stadium", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4b/Chattogram_Challengers_logo.svg/220px-Chattogram_Challengers_logo.svg.png" },
    { id: 6, name: "Khulna Tigers", shortName: "KT", city: "Khulna", coach: "Talha Jubair", captain: "Anamul Haque", homeGround: "Sher-e-Bangla National Cricket Stadium", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Khulna_Tigers_logo.svg/220px-Khulna_Tigers_logo.svg.png" },
    { id: 7, name: "Duronto Dhaka", shortName: "DD", city: "Dhaka", coach: "Khaled Mahmud", captain: "Mosaddek Hossain", homeGround: "Sher-e-Bangla National Cricket Stadium", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4d/Duronto_Dhaka_logo.svg/220px-Duronto_Dhaka_logo.svg.png" }
  ];

  const players = [
    { id: 1, name: "Tamim Iqbal", teamId: 1, role: "Batsman", nationality: "Bangladeshi" },
    { id: 2, name: "Litton Das", teamId: 2, role: "Wicketkeeper-Batsman", nationality: "Bangladeshi" },
    { id: 3, name: "Shakib Al Hasan", teamId: 3, role: "All-rounder", nationality: "Bangladeshi" },
    { id: 4, name: "Mashrafe Mortaza", teamId: 4, role: "Bowler", nationality: "Bangladeshi" },
    { id: 5, name: "Mushfiqur Rahim", teamId: 1, role: "Wicketkeeper-Batsman", nationality: "Bangladeshi" },
    { id: 6, name: "Mustafizur Rahman", teamId: 2, role: "Bowler", nationality: "Bangladeshi" }
  ];

  const standings = [
    { teamId: 1, played: 12, won: 7, lost: 5, pts: 14, nrr: 0.434 },
    { teamId: 2, played: 12, won: 8, lost: 4, pts: 16, nrr: 0.623 },
    { teamId: 3, played: 12, won: 9, lost: 3, pts: 18, nrr: 1.432 },
    { teamId: 4, played: 12, won: 5, lost: 7, pts: 10, nrr: -0.211 },
    { teamId: 5, played: 12, won: 5, lost: 7, pts: 10, nrr: -0.412 },
    { teamId: 6, played: 12, won: 5, lost: 7, pts: 10, nrr: -0.647 },
    { teamId: 7, played: 12, won: 3, lost: 9, pts: 6, nrr: -1.234 }
  ];

  const logs: string[] = [
    `[${new Date().toISOString()}] Server started on port ${PORT}`,
    `[${new Date().toISOString()}] Database initialized with mock BPL data`,
  ];

  const addLog = (msg: string) => {
    const log = `[${new Date().toISOString()}] ${msg}`;
    logs.push(log);
    if (logs.length > 50) logs.shift();
    console.log(log);
  };

  // API Routes
  app.get("/api/teams", (req, res) => {
    addLog("GET /api/teams");
    res.json(teams);
  });

  app.get("/api/players", (req, res) => {
    addLog("GET /api/players");
    res.json(players);
  });

  app.get("/api/standings", (req, res) => {
    addLog("GET /api/standings");
    res.json(standings);
  });

  app.get("/api/logs", (req, res) => {
    res.json(logs);
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    addLog(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
