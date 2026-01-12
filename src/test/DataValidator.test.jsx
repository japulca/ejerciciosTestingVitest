import { describe, it, expect } from "vitest";
// 💡 IMPORTACIÓN ACTUALIZADA: Usando el nombre correcto de la función
import { calculateDiscount } from "../utils/DataValidator.js";
// Usamos 'describe' para agrupar todos los tests relacionados con la función de descuento.
describe("calculateDiscount", () => {
  // --- Tests de Éxito (Cálculos Nominales) ---

  it("debe calcular el precio con un descuento nominal del 20%", () => {
    // ARRANGE (Preparar: Precio de 100, Descuento del 20%)
    const price = 100;
    const discount = 20;

    // ACT (Ejecutar: Llamar a la función)
    const result = calculateDiscount(price, discount);

    // ASSERT (Verificar: El resultado debe ser 80)
    expect(result).toBe(80.0);
  });

  // --- Test 2 Testear con 0% de descuento (Caso Borde)
  it("debe devolver el precio original cuando el descuento es 0% ", () => {
    // ARRANGE (Preparar: Precio de 100, Descuento del 20%)
    const price = 100;
    const discount = 0;
    // ACT (Ejecutar: Llamar a la función)
    const result = calculateDiscount(price, discount);

    // ASSERT (Verificar: El resultado debe ser 100)
    expect(result).toBe(100.0);
  });

  // --- Test 3 Testear con 100% de descuento (Caso Borde) ---

  it("debe devolver cero cuando el descuento es 100% ", () => {
    // ARRANGE (Preparar: Precio de 100, Descuento del 20%)
    const price = 100;
    const discount = 100;
    // ACT (Ejecutar: Llamar a la función)
    const result = calculateDiscount(price, discount);

    // ASSERT (Verificar: El resultado debe ser 0)
    expect(result).toBe(0.0);
  });

  // --- Test 4: Verificar que se lanza un error si el precio inicial es cero o negativo.

  it("lanza un error si el precio inicial es cero o negativo", () => {
    // ARRANGE (Preparar: Precio de 0, Descuento del 50%)
    const price = 0;
    const discount = 50;
    // ACT & ASSERT
    expect(() => calculateDiscount(price, discount)).toThrow(
      "Parámetros de entrada inválidos."
    );
  });

  // --- Tests 5: Precisión Decimal Verificar que el resultado se redondea correctamente a dos decimales (Punto 13).

  it("Verificar que el resultado se redondea correctamente a dos decimales", () => {
    // ARRANGE
    const price = 10;
    const discount = 33.33;

    /// ACT (Ejecutar: Llamar a la función)
    const result = calculateDiscount(price, discount);

    // ASSERT
    expect(result).toBe(6.67);
  });

  // -- Test 6: testear el toThrow todos los casos posibles

  it("debe lanzar un error si el precio es negativo", () => {
    // ARRANGE
    const price = -10;
    const discount = 20;

    // ACT & ASSERT
    expect(() => calculateDiscount(price, discount)).toThrow(
      "Parámetros de entrada inválidos."
    );
  });

  it("debe lanzar un error si el precio es cero", () => {
    // ARRANGE
    const price = 0;
    const discount = 20;

    // ACT & ASSERT
    expect(() => calculateDiscount(price, discount)).toThrow(
      "Parámetros de entrada inválidos."
    );
  });

  it("debe lanzar un error si el descuento es negativo", () => {
    // ARRANGE
    const price = 100;
    const discount = -5;

    // ACT & ASSERT
    expect(() => calculateDiscount(price, discount)).toThrow(
      "Parámetros de entrada inválidos."
    );
  });

  it("debe lanzar un error si el descuento es mayor a 100", () => {
    // ARRANGE
    const price = 100;
    const discount = 150;

    // ACT & ASSERT
    expect(() => calculateDiscount(price, discount)).toThrow(
      "Parámetros de entrada inválidos."
    );
  });
});
