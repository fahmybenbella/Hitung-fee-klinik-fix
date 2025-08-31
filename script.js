function performCalculation(value, percent, operator) {
    if (isNaN(value) || isNaN(percent)) {
        return null;
    }

    let result = 0;
    switch (operator) {
        case '*':
            result = value * (percent / 100);
            break;
        case '+':
            result = value + (value * percent / 100);
            break;
        case '-':
            result = value - (value * percent / 100);
            break;
        case '/':
            if (percent === 0) {
                return 'Tidak bisa dibagi 0';
            }
            result = value / (percent / 100);
            break;
    }
    return result.toFixed(2);
}

function updateResults() {
    const hnaValue = parseFloat(document.getElementById('hna-value').value) || 0;
    const hnaPercent = parseFloat(document.getElementById('hna-percent').value) || 0;
    const hnaOperator = document.getElementById('hna-operator').value;

    const totalValue = parseFloat(document.getElementById('total-value').value) || 0;
    const totalPercent = parseFloat(document.getElementById('total-percent').value) || 0;
    const totalOperator = document.getElementById('total-operator').value;

    const irmanPPNValue = parseFloat(document.getElementById('irman-ppn-value').value) || 0;
    const irmanPPNResult = (irmanPPNValue + (irmanPPNValue * 0.11)).toFixed(2);

    const irmanCalcValue = parseFloat(document.getElementById('irman-calc-value').value) || 0;
    const irmanCalcPercent = parseFloat(document.getElementById('irman-calc-percent').value) || 0;
    const irmanCalcOperator = document.getElementById('irman-calc-operator').value;
    const irmanCalcResult = performCalculation(irmanCalcValue, irmanCalcPercent, irmanCalcOperator);
    
    let feeValue1 = parseFloat(document.getElementById('fee-value-1').value) || 0;
    let feeValue2 = parseFloat(document.getElementById('fee-value-2').value) || 0;
    const feeOperator1 = document.getElementById('fee-operator-1').value;

    let feeResult;
    switch (feeOperator1) {
        case '+': feeResult = feeValue1 + feeValue2; break;
        case '-': feeResult = feeValue1 - feeValue2; break;
        case '*': feeResult = feeValue1 * feeValue2; break;
        case '/': feeResult = (feeValue2 !== 0) ? feeValue1 / feeValue2 : 'NaN'; break;
    }

    let feeFixValue1 = parseFloat(document.getElementById('fee-fix-value-1').value) || 0;
    let feeFixValue2 = parseFloat(document.getElementById('fee-fix-value-2').value) || 0;
    const feeFixOperator = document.getElementById('fee-fix-operator').value;
    
    let feeFixResult;
    switch (feeFixOperator) {
        case '+': feeFixResult = feeFixValue1 + feeFixValue2; break;
        case '-': feeFixResult = feeFixValue1 - feeFixValue2; break;
        case '*': feeFixResult = feeFixValue1 * feeFixValue2; break;
        case '/': feeFixResult = (feeFixValue2 !== 0) ? feeFixValue1 / feeFixValue2 : 'NaN'; break;
    }

    const hnaResult = performCalculation(hnaValue, hnaPercent, hnaOperator);
    const totalResult = performCalculation(totalValue, totalPercent, totalOperator);
    const feeResultFormatted = (typeof feeResult === 'number') ? feeResult.toFixed(2) : feeResult;
    const feeFixResultFormatted = (typeof feeFixResult === 'number') ? feeFixResult.toFixed(2) : feeFixResult;

    let resultText = '';
    resultText += 'Hasil HNA: ' + (hnaResult !== null ? hnaResult : 'Masukkan data lengkap') + '\n';
    resultText += 'Hasil Total Tagihan: ' + (totalResult !== null ? totalResult : 'Masukkan data lengkap') + '\n';
    resultText += 'Hasil Tagihan Irman (PPN 11%): ' + (irmanPPNResult > 0 ? irmanPPNResult : 'Masukkan nominal') + '\n';
    resultText += 'Hasil Tagihan Irman (persen): ' + (irmanCalcResult !== null ? irmanCalcResult : 'Masukkan data lengkap') + '\n';
    resultText += 'Hasil Fee Klinik: ' + feeResultFormatted + '\n';
    resultText += 'Hasil Fee Klinik Fix: ' + feeFixResultFormatted + '\n';
    
    document.getElementById('keterangan-hasil').value = resultText;
}
