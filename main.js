document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Scroll Animations
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // 2. Load Plotly Charts from Extracted JSON
    async function loadCharts() {
        try {
            const response = await fetch('assets/charts.json');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const chartsData = await response.json();

            // Configure Dark Theme Overrides for Plotly
            const darkThemeLayout = {
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                font: { color: '#e2e8f0', family: 'Inter, sans-serif' },
                colorway: ['#3b82f6', '#ec4899', '#8b5cf6', '#10b981', '#f59e0b'],
                margin: { t: 50, r: 20, l: 50, b: 50 }
            };

            const chartMap = {
                chart_1: 'chart_1', 
                chart_2: 'chart_2', 
                chart_3: 'chart_3',
                chart_4: 'chart_4', // LF Residual
                chart_5: 'chart_5', // STH Residual
                chart_6: 'chart_6', // LF Coverage vs Lagged 
                chart_7: 'chart_7', // LF Socioeconomic 
                chart_8: 'chart_8', // STH Socioeconomic
                chart_9: 'chart_9', // Drug Combo
                chart_10: 'chart_10' // Choropleth
            };

            for (const [id, targetDivId] of Object.entries(chartMap)) {
                if (chartsData[id]) {
                    const data = chartsData[id].data;
                    const originalLayout = chartsData[id].layout;
                    
                    // Merge original layout with our dark theme
                    const layout = { ...originalLayout, ...darkThemeLayout };
                    
                    // Remove fixed dimensions to allow CSS to control size
                    delete layout.width;
                    delete layout.height;
                    layout.autosize = true;
                    
                    // Ensure choropleth maps adjust to dark theme
                    if (layout.geo) {
                        layout.geo.bgcolor = 'rgba(0,0,0,0)';
                        layout.geo.lakecolor = 'rgba(0,0,0,0)';
                        layout.geo.showframe = false;
                        layout.geo.coastlinecolor = '#e2e8f0';
                    }

                    const targetDiv = document.getElementById(targetDivId);
                    if (targetDiv) {
                        targetDiv.innerHTML = ''; // Clear loader
                        Plotly.newPlot(targetDivId, data, layout, {responsive: true}).then(function() {
                            if (chartsData[id].frames) {
                                Plotly.addFrames(targetDivId, chartsData[id].frames);
                            }
                        });
                    }
                }
            }
            
            // Force Plotly to recalculate responsive bounds after rendering
            setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
            }, 300);

        } catch (error) {
            console.error('Error loading charts:', error);
            // Fallback: Notify user
            document.querySelectorAll('.loader').forEach(el => {
                el.innerHTML = 'Error loading chart data. Make sure assets/charts.json exists.';
            });
        }
    }

    // Initialize Chart loading
    loadCharts();
});
