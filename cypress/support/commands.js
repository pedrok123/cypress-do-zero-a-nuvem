Cypress.Commands.add(
  'fillMandatoryFieldsAndSubmit',
  ({
    firstname = 'John',
    lastname = 'Doe',
    email = 'johndoe@gmail.com',
    text = 'Teste.'
  } = {}) => {
    cy.get('#firstName').type(firstname)
    cy.get('#lastName').type(lastname)
    cy.get('#email').type(email)
    cy.get('#open-text-area').type(text)
    cy.contains('button', 'Enviar').click()
  }
)

