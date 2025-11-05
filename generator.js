// Fake Data Generator
class FakeDataGenerator {
    constructor() {
        this.currentPeriod = 'month';
        this.init();
    }

    init() {
        this.setupDateButtons();
        this.updateDateRanges();
        this.generateInitialData();
        this.setupAutoRefresh();
        this.setupEditableInputs();
    }

    setupDateButtons() {
        const buttons = document.querySelectorAll('.date-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentPeriod = btn.dataset.period;
                this.updateDateRanges();
                this.generateData();
            });
        });
    }

    updateDateRanges() {
        const now = new Date();
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        // This week range (current week starting from Sunday)
        const thisWeekStart = new Date(now);
        thisWeekStart.setDate(now.getDate() - now.getDay()); // Start of week (Sunday)
        const thisWeekEnd = new Date(thisWeekStart);
        thisWeekEnd.setDate(thisWeekStart.getDate() + 6);
        const thisWeekRangeEl = document.getElementById('thisweek-range');
        if (thisWeekRangeEl) {
            thisWeekRangeEl.textContent = `${monthNames[thisWeekStart.getMonth()]} ${thisWeekStart.getDate()} - ${monthNames[thisWeekEnd.getMonth()]} ${thisWeekEnd.getDate()}`;
        }
        
        // Week range (previous week)
        const weekStart = new Date(thisWeekStart);
        weekStart.setDate(thisWeekStart.getDate() - 7);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        const weekRangeEl = document.getElementById('week-range');
        if (weekRangeEl) {
            weekRangeEl.textContent = `${monthNames[weekStart.getMonth()]} ${weekStart.getDate()} - ${monthNames[weekEnd.getMonth()]} ${weekEnd.getDate()}`;
        }

        // Month range (current month from start to today)
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthEnd = new Date(now); // Today
        const monthRangeEl = document.getElementById('month-range');
        if (monthRangeEl) {
            monthRangeEl.textContent = `${monthNames[monthStart.getMonth()]} ${monthStart.getDate()} - ${monthNames[monthEnd.getMonth()]} ${monthEnd.getDate()}`;
        }

        // Previous month range
        const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
        const previousRangeEl = document.getElementById('previous-range');
        if (previousRangeEl) {
            previousRangeEl.textContent = `${monthNames[prevMonthStart.getMonth()]} ${prevMonthStart.getDate()} - ${monthNames[prevMonthEnd.getMonth()]} ${prevMonthEnd.getDate()}`;
        }
    }

    generateInitialData() {
        this.generateData();
    }

    generateData() {
        // Revenue
        const revenue = this.generateRevenue();
        const revenueValueEl = document.getElementById('revenue-value');
        const revenueComparisonEl = document.getElementById('revenue-comparison');
        if (revenueValueEl && !revenueValueEl.dataset.edited) {
            revenueValueEl.textContent = `$${revenue.current.toFixed(2)}`;
            revenueValueEl.dataset.value = `$${revenue.current.toFixed(2)}`;
            const inputEl = document.getElementById('revenue-value-input');
            if (inputEl) inputEl.value = `$${revenue.current.toFixed(2)}`;
        }
        if (revenueComparisonEl && !revenueComparisonEl.dataset.edited) {
            revenueComparisonEl.textContent = `$${revenue.previous.toFixed(2)}`;
            revenueComparisonEl.dataset.value = `$${revenue.previous.toFixed(2)}`;
            const inputEl = document.getElementById('revenue-comparison-input');
            if (inputEl) inputEl.value = `$${revenue.previous.toFixed(2)}`;
        }
        this.updateTrend('revenue', revenue.percent, revenue.positive);

        // Installs
        const installs = this.generateInstalls();
        const installsValueEl = document.getElementById('installs-value');
        const installsComparisonEl = document.getElementById('installs-comparison');
        if (installsValueEl && !installsValueEl.dataset.edited) {
            installsValueEl.textContent = installs.current;
            installsValueEl.dataset.value = installs.current;
            const inputEl = document.getElementById('installs-value-input');
            if (inputEl) inputEl.value = installs.current;
        }
        if (installsComparisonEl && !installsComparisonEl.dataset.edited) {
            installsComparisonEl.textContent = installs.previous;
            installsComparisonEl.dataset.value = installs.previous;
            const inputEl = document.getElementById('installs-comparison-input');
            if (inputEl) inputEl.value = installs.previous;
        }
        this.updateTrend('installs', installs.percent, installs.positive);

        // Trials New
        const trials = this.generateTrials();
        const trialsValueEl = document.getElementById('trials-value');
        const trialsComparisonEl = document.getElementById('trials-comparison');
        if (trialsValueEl && !trialsValueEl.dataset.edited) {
            trialsValueEl.textContent = trials.current;
            trialsValueEl.dataset.value = trials.current;
            const inputEl = document.getElementById('trials-value-input');
            if (inputEl) inputEl.value = trials.current;
        }
        if (trialsComparisonEl && !trialsComparisonEl.dataset.edited) {
            trialsComparisonEl.textContent = trials.previous;
            trialsComparisonEl.dataset.value = trials.previous;
            const inputEl = document.getElementById('trials-comparison-input');
            if (inputEl) inputEl.value = trials.previous;
        }
        this.updateTrend('trials', trials.percent, trials.positive);

        // Subscriptions New
        const subscriptions = this.generateSubscriptions();
        const subscriptionsValueEl = document.getElementById('subscriptions-value');
        const subscriptionsComparisonEl = document.getElementById('subscriptions-comparison');
        if (subscriptionsValueEl && !subscriptionsValueEl.dataset.edited) {
            subscriptionsValueEl.textContent = subscriptions.current;
            subscriptionsValueEl.dataset.value = subscriptions.current;
            const inputEl = document.getElementById('subscriptions-value-input');
            if (inputEl) inputEl.value = subscriptions.current;
        }
        if (subscriptionsComparisonEl && !subscriptionsComparisonEl.dataset.edited) {
            subscriptionsComparisonEl.textContent = subscriptions.previous;
            subscriptionsComparisonEl.dataset.value = subscriptions.previous;
            const inputEl = document.getElementById('subscriptions-comparison-input');
            if (inputEl) inputEl.value = subscriptions.previous;
        }
        this.updateTrend('subscriptions', subscriptions.percent, subscriptions.positive);

        // ARR
        const arr = this.generateARR();
        const arrValueEl = document.getElementById('arr-value');
        const arrComparisonEl = document.getElementById('arr-comparison');
        if (arrValueEl && !arrValueEl.dataset.edited) {
            arrValueEl.textContent = `$${arr.current.toFixed(2)}`;
            arrValueEl.dataset.value = `$${arr.current.toFixed(2)}`;
            const inputEl = document.getElementById('arr-value-input');
            if (inputEl) inputEl.value = `$${arr.current.toFixed(2)}`;
        }
        if (arrComparisonEl && !arrComparisonEl.dataset.edited) {
            arrComparisonEl.textContent = `$${arr.previous.toFixed(2)}`;
            arrComparisonEl.dataset.value = `$${arr.previous.toFixed(2)}`;
            const inputEl = document.getElementById('arr-comparison-input');
            if (inputEl) inputEl.value = `$${arr.previous.toFixed(2)}`;
        }
        this.updateTrend('arr', arr.percent, arr.positive);
    }

    generateRevenue() {
        const base = 5 + Math.random() * 15;
        const variation = (Math.random() - 0.3) * 0.5; // Slight positive bias
        const current = base * (1 + variation);
        const previous = base * (1 - variation * 0.5);
        const percent = ((current - previous) / previous) * 100;
        return {
            current: current,
            previous: previous,
            percent: Math.abs(percent),
            positive: percent > 0
        };
    }

    generateInstalls() {
        const base = 50 + Math.random() * 100;
        const variation = (Math.random() - 0.5) * 0.4;
        const current = Math.round(base * (1 + variation));
        const previous = Math.round(base * (1 - variation * 0.3));
        const percent = ((current - previous) / previous) * 100;
        return {
            current: current,
            previous: previous,
            percent: Math.abs(percent),
            positive: percent > 0
        };
    }

    generateTrials() {
        const base = Math.random() * 10;
        const current = Math.round(base);
        const previous = Math.round(base * (0.8 + Math.random() * 0.4));
        const percent = previous === 0 ? 0 : ((current - previous) / previous) * 100;
        return {
            current: current,
            previous: previous,
            percent: Math.abs(percent),
            positive: percent === 0 ? null : percent > 0
        };
    }

    generateSubscriptions() {
        const base = 0.5 + Math.random() * 5;
        const current = Math.round(base);
        const previous = Math.round(base * (0.7 + Math.random() * 0.6));
        const percent = previous === 0 ? 0 : ((current - previous) / previous) * 100;
        return {
            current: current,
            previous: previous,
            percent: Math.abs(percent),
            positive: percent === 0 ? null : percent > 0
        };
    }

    generateARR() {
        const base = 100 + Math.random() * 50;
        const variation = (Math.random() - 0.5) * 0.1;
        const current = base * (1 + variation);
        const previous = base * (1 - variation * 0.5);
        const percent = ((current - previous) / previous) * 100;
        return {
            current: current,
            previous: previous,
            percent: Math.abs(percent),
            positive: percent > 0
        };
    }

    updateTrend(kpiName, percent, isPositive) {
        const valueEl = document.getElementById(`${kpiName}-value`);
        if (!valueEl) return;
        
        const card = valueEl.closest('.kpi-card');
        const indicator = card.querySelector('.trend-indicator');
        const arrow = indicator.querySelector('.trend-arrow');
        const percentEl = indicator.querySelector('.trend-percent');
        const comparisonEl = document.getElementById(`${kpiName}-comparison`);

        // Calculate trend from current values
        let currentVal = null;
        let prevVal = null;
        
        if (valueEl.classList.contains('kpi-value-display')) {
            currentVal = this.parseValue(valueEl.textContent, valueEl.dataset.type);
        } else {
            currentVal = this.parseValue(valueEl.value, valueEl.dataset.type);
        }
        
        if (comparisonEl) {
            if (comparisonEl.classList.contains('kpi-comparison-display')) {
                prevVal = this.parseValue(comparisonEl.textContent, comparisonEl.dataset.type);
            } else {
                prevVal = this.parseValue(comparisonEl.value, comparisonEl.dataset.type);
            }
        }

        if (prevVal !== null && currentVal !== null && prevVal !== 0) {
            percent = Math.abs(((currentVal - prevVal) / prevVal) * 100);
            isPositive = currentVal > prevVal;
        } else if (prevVal === 0 && currentVal !== null && currentVal !== 0) {
            // Infinity case: previous is 0, current is not 0
            percent = Infinity;
            isPositive = true;
        }

        // Remove old classes
        indicator.classList.remove('positive', 'negative', 'neutral');
        valueEl.classList.remove('positive', 'negative', 'neutral');

        if (isPositive === null || (percent === 0 && percent !== Infinity)) {
            // Neutral
            indicator.classList.add('neutral');
            valueEl.classList.add('neutral');
            arrow.textContent = '—';
            if (percentEl) percentEl.textContent = '';
        } else if (percent === Infinity) {
            // Infinity
            indicator.classList.add('positive');
            valueEl.classList.add('positive');
            arrow.textContent = '↑';
            if (percentEl) percentEl.textContent = '∞';
        } else if (isPositive) {
            // Positive
            indicator.classList.add('positive');
            valueEl.classList.add('positive');
            arrow.textContent = '↑';
            if (percentEl) percentEl.textContent = `${percent.toFixed(1)}%`;
        } else {
            // Negative
            indicator.classList.add('negative');
            valueEl.classList.add('negative');
            arrow.textContent = '↓';
            if (percentEl) percentEl.textContent = `${percent.toFixed(1)}%`;
        }
    }

    parseValue(value, type) {
        if (!value) return null;
        const cleanValue = value.toString().replace(/[^0-9.-]/g, '');
        if (type === 'currency') {
            return parseFloat(cleanValue);
        } else if (type === 'number') {
            return parseInt(cleanValue, 10);
        }
        return null;
    }

    setupEditableInputs() {
        // Setup click handlers for display elements
        const displays = document.querySelectorAll('.kpi-value-display, .kpi-comparison-display');
        displays.forEach(display => {
            display.addEventListener('click', () => {
                const inputId = display.id + '-input';
                const inputEl = document.getElementById(inputId);
                if (inputEl) {
                    display.style.display = 'none';
                    inputEl.style.display = 'block';
                    inputEl.focus();
                    inputEl.select();
                    display.dataset.edited = 'true';
                }
            });
        });

        // Setup blur handlers for input elements
        const inputs = document.querySelectorAll('.kpi-value-input, .kpi-comparison-input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                let kpiName = input.id;
                if (kpiName.includes('-value-input')) {
                    kpiName = kpiName.replace('-value-input', '');
                } else if (kpiName.includes('-comparison-input')) {
                    kpiName = kpiName.replace('-comparison-input', '');
                }
                this.updateTrend(kpiName, 0, null);
            });

            input.addEventListener('blur', () => {
                // Format the value
                let formattedValue = input.value;
                if (input.dataset.type === 'currency') {
                    const value = this.parseValue(input.value, 'currency');
                    if (value !== null) {
                        formattedValue = `$${value.toFixed(2)}`;
                    }
                }

                // Update display element
                const displayId = input.id.replace('-input', '');
                const displayEl = document.getElementById(displayId);
                if (displayEl) {
                    displayEl.textContent = formattedValue;
                    displayEl.dataset.value = formattedValue;
                    displayEl.style.display = 'block';
                    displayEl.dataset.edited = 'true';
                }
                input.style.display = 'none';

                // Update trend
                let kpiName = input.id;
                if (kpiName.includes('-value-input')) {
                    kpiName = kpiName.replace('-value-input', '');
                } else if (kpiName.includes('-comparison-input')) {
                    kpiName = kpiName.replace('-comparison-input', '');
                }
                this.updateTrend(kpiName, 0, null);
            });

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    input.blur();
                }
            });
        });
    }

    setupAutoRefresh() {
        // Her 5 saniyede bir otomatik güncelle (sadece düzenlenmemiş değerler için)
        setInterval(() => {
            this.generateData();
        }, 5000);
    }
}

// Sayfa yüklendiğinde başlat
document.addEventListener('DOMContentLoaded', () => {
    new FakeDataGenerator();
});

// Saati güncelle
function updateTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    document.querySelector('.status-left').textContent = `${hours}:${minutes}`;
}

updateTime();
setInterval(updateTime, 60000); // Her dakika güncelle

