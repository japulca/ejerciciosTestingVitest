import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "../components/Counter.jsx";

// NOTA: Recuerda que para testear correctamente el estado, necesitas usar `await`
// o `findBy...` en casos más complejos, pero para los clics simples, `fireEvent.click`
// suele ser suficiente.

//RECOMENDACION: Sigue el patrón AAA (Arrange, Act, Assert) en cada test para mantener claridad.
//PONER await donde sea necesario, sobretodo en los fireEvent en casos más complejos, pero en estos básicos no es obligatorio
describe("Counter Component", () => {
  // --- TEST 1: Verificar el estado inicial ---
  it("debe renderizar el contador con el valor inicial de 0", () => {
    // ARRANGE: Renderizar el componente
    render(<Counter />);

    // ACT: No hay acció

    // ASSERT: Verificar el valor en el DOM
    expect(screen.getByTestId("current-count")).toHaveTextContent("0");
  });

  // --- TEST 2: Incremento básico (AAA) ---
  it("debe incrementar el contador en 1 al hacer clic", async () => {
    // ARRANGE
    render(<Counter />);
    const incrementButton = screen.getByTestId("btn-incrementar");

    // ACT
    //await no es obligatorio aquí pero puede ser útil en casos más complejos
    fireEvent.click(incrementButton);

    // ASSERT
    expect(screen.getByTestId("current-count")).toHaveTextContent("1");
  });

  // --- TEST 3: Límite Mínimo (Caso Borde) ---
  it("debe mostrar la advertencia de límite mínimo al iniciar y no permitir decrementar", () => {
    // ARRANGE
    render(<Counter />);
    const decrementButton = screen.getByTestId("btn-decrementar");

    // ASSERT - Al iniciar en 0, debe mostrar advertencia de mínimo
    expect(screen.getByTestId("min-warning")).toBeInTheDocument();
    expect(screen.getByTestId("min-warning")).toHaveTextContent(
      "Límite Mínimo alcanzado."
    );

    // ASSERT - El botón de decrementar debe estar deshabilitado
    expect(decrementButton).toBeDisabled();

    // ACT - Intentar decrementar (no debería hacer nada porque está deshabilitado)
    fireEvent.click(decrementButton);

    // ASSERT - El valor debe seguir en 0
    expect(screen.getByTestId("current-count")).toHaveTextContent("0");
  });

  // --- TEST 4: Decremento básico ---

  it("debe decrementar el contador en 1 al hacer clic", async () => {
    // ARRANGE
    render(<Counter initialValue={5} />);
    const decrementButton = screen.getByTestId("btn-decrementar");

    // ACT
    //await no es obligatorio aquí pero puede ser útil en casos más complejos
    fireEvent.click(decrementButton);

    // ASSERT
    expect(screen.getByTestId("current-count")).toHaveTextContent("4");
  });

  // --- TEST 5: Límite Máximo ---

  it("debe mostrar la advertencia de límite máximo", () => {
    // ARRANGE
    render(<Counter initialValue={10} />);

    // ASSERT - Al llegar a 10, debe mostrar advertencia de maximo
    expect(screen.getByTestId("max-warning")).toBeInTheDocument();
    expect(screen.getByTestId("max-warning")).toHaveTextContent(
      "Límite Máximo alcanzado."
    );

    // ASSERT - El valor debe seguir en 0
    expect(screen.getByTestId("current-count")).toHaveTextContent("10");
  });

  // --- TEST 6: Incremento hasta el máximo y verificar estado del botón ---

  it("Incremento hasta el máximo y verificar estado del botón ", () => {
    // ARRANGE
    render(<Counter initialValue={10} />);

    const incrementButton = screen.getByTestId("btn-incrementar");

    // ASSERT - Al llegar a 10, debe estar deshabilitado
    expect(incrementButton).toBeDisabled();
  });

  // --- TEST 7: Decremento hasta el mínimo y verificar estado del botón ---

  it("Decremento hasta el mínimo y verificar estado del botón", () => {
    // ARRANGE
    render(<Counter initialValue={0} />);

    const decrementButton = screen.getByTestId("btn-decrementar");

    // ASSERT - Al llegar a 0, debe estar deshabilitado
    expect(decrementButton).toBeDisabled();
  });

  // --- TEST 8: Resetear el contador ---
  it("debe resetear el contador al valor inicial al hacer clic en reset", () => {
    // ARRANGE
    render(<Counter />);
    const incrementButton = screen.getByTestId("btn-incrementar");
    const resetButton = screen.getByTestId("btn-reset");

    // ACT - Incrementar 3 veces
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);

    // ACT - Reset
    fireEvent.click(resetButton);

    // ASSERT - Debe volver a 0
    expect(screen.getByTestId("current-count")).toHaveTextContent("0");
  });
});
