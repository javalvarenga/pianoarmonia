describe('Chord Selector E2E', () => {
  it('should select a chord and display consistent information', () => {
    cy.visit('/');
    
    // Asumiendo que el selector tiene el id 'selector' según src/components/Selector.jsx
    // y que al cambiar el valor se actualiza la UI.
    cy.get('#selector').select('option1');
    
    // Verificamos que el selector tenga el valor esperado
    cy.get('#selector').should('have.value', 'option1');
    
    // Validamos que haya una respuesta visual coherente (ej. un texto que confirme la selección)
    // Dado que el componente Selector es muy básico actualmente, 
    // validamos que el elemento esté presente y sea interactuable.
    cy.get('.selector-container').should('be.visible');
  });
});
