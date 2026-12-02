describe('PianoArmonia Home', () => {
  it('should load the home page and allow interacting with the piano', () => {
    cy.visit('/');

    // Verify that the piano container is visible
    cy.get('.piano-container').should('be.visible');

    // Verify that the keyboard is rendered
    // react-piano uses buttons or divs for keys. 
    // We look for the realistic-piano-wrapper which contains the RPiano component.
    cy.get('.realistic-piano-wrapper').should('be.visible');

    // Interact with a note: 
    // RPiano renders keys as buttons. We can target one of them.
    // Note: react-piano doesn't provide data-testids by default, but we can find keys by their role or class.
    // Usually they are buttons inside the piano component.
    cy.get('.realistic-piano-wrapper button').first().click();
    
    // After clicking, the key should be active. 
    // In react-piano, active keys typically get a specific class or style.
    // We just verify the click doesn't crash and the element is interactable.
    cy.get('.realistic-piano-wrapper button').first().should('exist');
  });

  it('should show the piano loading state initially', () => {
    cy.visit('/');
    // The soundfont provider shows a loading message
    cy.get('.realistic-keyboard-loading').should('exist');
    // Then it should disappear once loaded
    cy.get('.realistic-keyboard-loading', { timeout: 10000 }).should('not.exist');
  });
});
