

const years = [
    2000, 2002, 2004, 2006, 2008,
    2010, 2012, 2014, 2016, 2018, 2020
];

const temperatureChange = [
    0.42, 0.45, 0.48, 0.52, 0.58,
    0.72, 0.78, 0.87, 0.95, 0.98, 1.02
];

const ctx = document.getElementById('tempChart').getContext('2d');

const chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: years,
        datasets: [{
            label: 'Global Temperature Increase (°C)',
            data: temperatureChange,
            borderWidth: 2,
            fill: false
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                title: {
                    display: true,
                    text: 'Temperature Change (°C)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Year'
                }
            }
        }
    }
});

const slider = document.getElementById('yearRange');

slider.addEventListener('input', () => {
    const value = slider.value;
    chart.data.labels = years.slice(0, value);
    chart.data.datasets[0].data = temperatureChange.slice(0, value);
    chart.update();
});
