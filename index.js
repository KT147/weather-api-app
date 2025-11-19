import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use("/leaflet", express.static("node_modules/leaflet/dist"));

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.json())

app.get("/", async (req, res) => {
  try {
    const latitude = 58.24;
    const longitude = 22.48;
    const result = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current_weather=true`
    );
    const data = result.data;

    res.render("index", { data });
    console.log(data);
  } catch (error) {
    console.log(error);
    res.render("index", { data: { current_weather: { temperature: "N/A" } } });
  }
});

app.post("/api/send-coords", async (req, res) => {
    const { latitude, longitude } = req.body;
    console.log("Saadud koordinaadid:", latitude, longitude);
  
    try {
      const result = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const data = result.data;
  
      res.json({ success: true, weather: data.current_weather });
    } catch (error) {
      console.error("API error:", error);
      res.status(500).json({ success: false, error: "API päring ebaõnnestus" });
    }
  });
  
  

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}`);
});
