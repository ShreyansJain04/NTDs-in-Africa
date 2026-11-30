# Neglected Tropical Diseases in Africa: an interactive analysis

<p align="center">
  <img src="https://shreyansjain04.github.io/assets/img/projects/ntds-africa/thumb.jpg" alt="NTDs in Africa dashboard" width="720">
</p>

<p align="center">
  <a href="https://umang-shikarvar.github.io/NTDs-in-Africa/"><b>Live dashboard</b></a> ·
  <a href="https://shreyansjain04.github.io/projects/ntds-africa/"><b>Write-up</b></a>
</p>

Are mass drug administration programmes for **lymphatic filariasis (LF)** and **soil-transmitted helminthiases (STH)** reaching the people who need them, and what explains the gaps between countries? Two decades of WHO coverage data, joined with GDP, sanitation, urbanisation, health spending and development aid, tested hypothesis by hypothesis and published as an interactive dashboard.

## What the data says

| Hypothesis | Finding |
|---|---|
| Coverage improves over time | Yes (p < 0.001): about **+1.32 points/year for LF** and **+2.28 for STH** |
| Treatment follows need | People requiring and receiving LF treatment correlate at **r = 0.75** |
| The drug combination matters | LF coverage differs by type of MDA (ANOVA F = 4.0, p = 0.0006) |
| Urbanisation helps | Significant for LF (p = 0.001), not for STH (p = 0.095) |
| Richer countries report higher coverage | No — lagged GDP per capita is *negatively* associated, consistent with programmes scaling down as countries develop |

Residuals against GDP flag over- and under-performers: Burkina Faso stands out for LF, while Angola and the Central African Republic fall well short. Low R² throughout says wealth is far from the whole story.

## What's inside

- **Web dashboard:** a static dark-mode site (`index.html`, `main.js`, `style.css`) that renders the charts natively.
- **Interactive charts:** Plotly time series, scatter plots, choropleth maps and parallel coordinates.
- **Hypothesis testing:** regressions, t-tests, Pearson correlations and ANOVA in `wa.ipynb`.
- **Data engineering:** two decades of country-level public-health and economic data, cleaned and joined.

## Project Structure
- `index.html`: The main premium web dashboard.
- `wa.ipynb`: The core analytical Jupyter Notebook containing statistical testing.
- `notebook_export.html`: The original raw notebook HTML export.
- `assets/charts.json`: The extracted Plotly configurations used natively by the frontend.
- `data/`: Segregated raw inputs and processed outputs.

## Run Locally
Simply start a local Python HTTP server to view the dashboard properly (allowing the data `fetch()` calls to succeed):
```bash
python3 -m http.server
```
Then navigate to `http://localhost:8000`.

Built as a course project for CS 328 at IIT Gandhinagar.

---

<sub>More projects at <a href="https://shreyansjain04.github.io">shreyansjain04.github.io</a>.</sub>
