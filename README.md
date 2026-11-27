# Logan Jiang — Personal Portfolio

Live site: https://loganjiangca.github.io/

A static portfolio with English, French, and Chinese navigation. The categories are ordered **01 AML Analytics → 02 Solution Consulting → 03 Statistical & Machine Learning → 04 Quantitative Investing**. Only published work is listed: two AML projects, one consulting project, two machine-learning projects, and two quantitative tools. The five hosted projects open in English, with language options ordered English, Français, 中文. The machine-learning entries link to their complete English notebooks on GitHub.

## Published projects

| Category | Project | Entry point | Source deliverable |
| --- | --- | --- | --- |
| AML Analytics | AML Detection Platform Model | [`projects/aml/`](projects/aml/index.html) | Static application with five business models, 42 rule groups and 68 source sub-rules |
| AML Analytics | Securities Market Insider Trading Risk Assessment Model | [`projects/insider-trading/`](projects/insider-trading/index.html) | Standalone research presentation distinguishing report content from the fictional interactive case |
| Solution Consulting | Police Academy Big Data Practical Training Platform | [`projects/police-academy/`](projects/police-academy/index.html) | Finalized trilingual solution-design case study under Solution Consulting |
| Statistical & Machine Learning | Pharmacy Transaction Revenue Prediction (Machine Learning) | [Original notebook](https://github.com/LoganJiangCa/Machine-Learning-projects/blob/main/pharmacy-revenue-prediction/pharmacy_revenue_prediction_ML%20project.ipynb) | Public English notebook: 62,139 pharmacy sales records; linear regression and random forest; per-transaction revenue prediction with known units sold |
| Statistical & Machine Learning | Hotel Booking Cancellation Prediction | [Complete notebook](https://github.com/LoganJiangCa/Hotel-Cancellation-Prediction/blob/main/notebooks/hotel_cancellation_prediction.ipynb) | Team project with 87,229 cleaned bookings. Logan's contribution covers model comparison, chronological cross-validation and error analysis. The team's final ensemble has test ROC-AUC 0.804 |
| Quantitative Investing | Stock Quotes & Technical Analysis | [Open project](Stock%20Quantitative_Tools/Stock%20Quotes%20%26%20Technical%20Analysis.%20bilingual.html) | Standalone HTML in `Stock Quantitative_Tools/` |
| Quantitative Investing | Oversold Reversal Stock Screener | [Open project](Stock%20Quantitative_Tools/%E8%B6%85%E8%B7%8C%E5%8F%8D%E5%BC%B9%E7%9F%AD%E7%BA%BF%E9%80%89%E8%82%A1%E5%99%A8.html) | Standalone HTML in `Stock Quantitative_Tools/` |

The AML application uses synthetic demonstration data, retains original rule thresholds and model scores, and explicitly identifies unresolved rules. CSV imports are processed locally in the visitor's browser. The insider trading project distinguishes its research report from its fictional interactive case.

The published projects preserve their original analysis logic and source parameters while providing translated interfaces. Development environments, browser profiles, caches, and private working files are excluded from these project folders.

The Police Academy project is the first entry in Solution Consulting. Its English, French and Chinese cards open the corresponding project language. The case study covers the author’s contribution, delivered results, information-laboratory architecture, five modules, two parallel teaching workflows, and hardware/floor plans. Only final static pages and assets are published; the original Word document and local editing material are excluded.

The hotel project is the second entry in Statistical & Machine Learning. Its English, French and Chinese cards open the complete English notebook. The right-hand panel shows **My contribution**, covering Logan's work in Sections 12–14 of the final notebook.

- Compared 8 algorithms across 24 combinations of models and features.
- Used 5 expanding-window folds, refitting preprocessing within each training fold and assessing ROC-AUC, F1 and Brier scores.
- Calculated permutation importance and analysed false positives, false negatives and confident errors by hotel and market segment.
- Compared error overlap and shortlisted 4 models for subsequent tuning.

Categories containing one project keep the 01/01 indicator and hide unavailable navigation controls. The two-project categories retain horizontal carousel navigation. Unpublished placeholders are removed from every category.

## Preview and deployment

Project cards link to explicit HTML files so the same destinations work when opening the local homepage and on GitHub Pages. Open the root `index.html` in a browser, or serve the repository root with any static HTTP server, for example `python -m http.server 8000`, then open `http://localhost:8000/`.

GitHub Pages publishes the repository root from `main`; no build or backend is required. The root `.nojekyll` file disables Jekyll processing.
