# Logan Jiang — Personal Portfolio

Live site: https://loganjiangca.github.io/

A static portfolio with English, French, and Chinese navigation. The categories are ordered **01 Data Analysis & Machine Learning → 02 AML Analytics → 03 Solution Consulting → 04 Quantitative Investing**. Only published work is listed: three AML projects, one consulting project, two machine-learning projects, and two quantitative tools. The six projects hosted on GitHub Pages default to English and offer French and Chinese. The AML graph screening project and Police Academy case study also follow the language selected on the portfolio homepage. The pharmacy card opens the original analysis notebook. The hotel card opens the interactive cancellation-risk project, with a separate link to the full analysis notebook.

## Published projects

| Category | Project | Entry point | Source deliverable |
| --- | --- | --- | --- |
| AML Analytics | AML Detection Platform Model | [`projects/aml/`](projects/aml/index.html) | Static application with five business models, 42 rule groups and 68 source sub-rules |
| AML Analytics | Securities Market Insider Trading Risk Assessment Model | [`projects/insider-trading/`](projects/insider-trading/index.html) | Standalone research presentation distinguishing report content from the fictional interactive case |
| AML Analytics | Combining Account Behavior Analysis and Graph Deep Learning for AML Screening | [Open project](projects/aml-graph-screening/index.html) | Trilingual interactive screening and account review on simulated IBM transfers using a random forest and GINE |
| Solution Consulting | Police Academy Big Data Practical Training Platform | [`projects/police-academy/`](projects/police-academy/index.html) | Finalized trilingual solution-design case study under Solution Consulting |
| Data Analysis & Machine Learning | Pharmacy Transaction Revenue Prediction (Machine Learning) | [Original notebook](https://github.com/LoganJiangCa/Machine-Learning-projects/blob/main/pharmacy-revenue-prediction/pharmacy_revenue_prediction_ML%20project.ipynb) | Public English notebook: 62,139 pharmacy sales records; linear regression and random forest; per-transaction revenue prediction with known units sold |
| Data Analysis & Machine Learning | Hotel Booking Cancellation Prediction (Deep Learning) | [Interactive project](https://hotel-booking-risk-logan.creamyarrow4.chatgpt.site/) · [Complete notebook](https://github.com/LoganJiangCa/Hotel-Cancellation-Prediction/blob/main/notebooks/hotel_cancellation_prediction.ipynb) | Team project with 87,229 cleaned bookings. Logan's contribution covers model comparison, chronological cross-validation and error analysis. The team's final ensemble has test ROC-AUC 0.804 |
| Quantitative Investing | Stock Quotes & Technical Analysis | [Open project](Stock%20Quantitative_Tools/Stock%20Quotes%20%26%20Technical%20Analysis.%20bilingual.html) | Standalone HTML in `Stock Quantitative_Tools/` |
| Quantitative Investing | Oversold Reversal Stock Screener | [Open project](Stock%20Quantitative_Tools/%E8%B6%85%E8%B7%8C%E5%8F%8D%E5%BC%B9%E7%9F%AD%E7%BA%BF%E9%80%89%E8%82%A1%E5%99%A8.html) | Standalone HTML in `Stock Quantitative_Tools/` |

## Project notes

### AML and financial crime

- **AML application.** Uses synthetic demonstration data, preserves original rule thresholds and model scores, and identifies unresolved rules.
- **CSV processing.** Imported data is processed locally in the visitor's browser.
- **Insider trading.** The project clearly identifies its research report and fictional interactive case.

### Police Academy training platform

- **Portfolio entry.** The first project in Solution Consulting.
- **Languages.** English, French and Chinese cards open the corresponding project language.
- **Case study.** Covers the author's contribution, delivered results, laboratory architecture, five modules, two parallel teaching workflows, and hardware and floor plans.
- **Published material.** Final static pages and assets are included. The original Word document and local editing material are excluded.

### Hotel booking cancellation prediction

- **Portfolio entry.** The second project in Data Analysis & Machine Learning.
- **Notebook access.** The hotel card opens the interactive site. A dedicated button in the project details opens the complete English notebook.

The right-hand **My contribution** panel describes Logan's work in Sections 12–14 of the final notebook.

- **Model comparison.** Compared 8 algorithms across 24 combinations of models and features.
- **Validation.** Used 5 expanding-window folds, refitting preprocessing within each training fold and assessing ROC-AUC, F1 and Brier scores.
- **Interpretation and error analysis.** Calculated permutation importance and analysed false positives, false negatives and confident errors by hotel and market segment.
- **Model selection.** Compared error overlap and shortlisted 4 models for subsequent tuning.

## Presentation and navigation

- **Portfolio.** Category selectors and the project gallery appear first. Clients Served, Industry Focus and Analytical Focus follow the complete Portfolio section.
- **Analysis and translations.** Published projects preserve their original analysis logic and source parameters while providing translated interfaces.
- **Project files.** Development environments, browser profiles, caches and private working files are excluded.
- **Single-project categories.** Show the 01/01 indicator and hide unavailable navigation controls.
- **Multi-project categories.** Use horizontal carousel navigation.
- **Project availability.** Only published work is displayed, with unpublished placeholders removed.

## Preview and deployment

Project cards link to explicit HTML files so the same destinations work when opening the local homepage and on GitHub Pages. Open the root `index.html` in a browser, or serve the repository root with any static HTTP server, for example `python -m http.server 8000`, then open `http://localhost:8000/`.

GitHub Pages publishes the repository root from `main`; no build or backend is required. The root `.nojekyll` file disables Jekyll processing.
