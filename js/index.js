//Övning 1

function isRealNumber(n) {
    return typeof n === 'number' && Number.isFinite(n);
  }
  
  function multiply(x, y) {
    if (!isRealNumber(x) || !isRealNumber(y)) {
      return 'Error: båda parametrarna måste vara siffror (ändliga tal).';
    }
    return x * y;
  }
  

  // Övning 2

  function capitalize(text) {

    if (typeof text !== 'string') {
      return 'Error: input måste vara en sträng.';
    }
    if (text.length === 0) {
      return 'Error: strängen får inte vara tom.';
    }
    return text[0].toUpperCase() + text.slice(1);
  }

    module.exports = { multiply, capitalize };