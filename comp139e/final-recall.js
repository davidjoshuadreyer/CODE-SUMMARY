// Each pair follows the order of questions 18 and 19 in the corresponding paper.
window.compRecall = {
  A: [
    {
      skill: 'Levels of testing',
      prompt: 'You test a sensor reader and a display function separately, then connect them to check that both use Celsius. Name the testing level at each stage and explain your choice.',
      answer: 'The separate checks are unit tests because each exercises one function in isolation. The combined check is an integration test because it checks whether the two functions agree on the units of the data they exchange.',
      checks: [
        'I identified the isolated checks as unit tests.',
        'I identified the combined check as an integration test and explained the need to agree on units.'
      ],
      hint: 'What can go wrong at the point where the functions exchange data?'
    },
    {
      skill: 'Method signatures',
      prompt: 'A C++ class has a public method declared as `bool contains(int id)`. Write the operation exactly as it should appear in the UML class diagram.',
      answer: '`+contains(id: int): bool`',
      checks: [
        'I wrote `+` before `contains` for public visibility.',
        'I put `id: int` inside the parentheses and `: bool` after them.'
      ],
      hint: 'Separate the visibility, operation name, parameter and return type.'
    }
  ],
  B: [
    {
      skill: 'Selecting a test strategy',
      prompt: 'Mia tests a parking fee calculator using only the posted rates, while Lee reads the code and picks inputs to exercise both outcomes of each decision. Name each testing strategy and give the clue that identifies it.',
      answer: 'Mia uses black-box testing because the rate schedule supplies the expected behaviour. Lee uses white-box testing because the code’s branches guide the choice of inputs.',
      checks: [
        'I linked Mia’s use of the published rates to black-box testing.',
        'I linked Lee’s use of the code branches to white-box testing.'
      ],
      hint: 'Consider how each tester decided which inputs to try.'
    },
    {
      skill: 'Whole–part relationships',
      prompt: 'Each order line belongs to a single order and is destroyed when that order is deleted. Name the UML relationship between `Order` and `OrderLine` and describe the connector, including which end has the symbol.',
      answer: 'This is composition because an order line depends on its order for its lifetime. Draw a solid line with a filled diamond at the `Order` end.',
      checks: [
        'I named composition because an order line cannot outlive its order.',
        'I put the filled diamond at the `Order` end of a solid line.'
      ],
      hint: 'Which class is the whole, and can the part survive on its own?'
    }
  ],
  C: [
    {
      skill: 'Reliability measures',
      prompt: 'A ticket machine fails to print a ticket on 4 of 500 print requests. Name the reliability measure estimated from these counts and calculate its value as a percentage.',
      answer: 'The measure is probability of failure on demand (POFOD). The estimate is `4 / 500 = 0.008`, or 0.8% per request.',
      checks: [
        'I named POFOD or wrote out probability of failure on demand.',
        'I divided 4 failures by 500 requests and converted the result to 0.8%.'
      ],
      hint: 'Look at what the denominator counts.'
    },
    {
      skill: 'Use case relationships',
      prompt: 'Every ATM withdrawal must check the balance, and printing a receipt is optional. Write two labelled UML arrows using the use cases Withdraw cash, Check balance and Print receipt.',
      answer: 'Withdraw cash ╌╌«include»╌╌→ Check balance. Print receipt ╌╌«extend»╌╌→ Withdraw cash.',
      checks: [
        'I drew «include» from Withdraw cash to Check balance.',
        'I drew «extend» from Print receipt to Withdraw cash.'
      ],
      hint: 'Identify the required step and the optional addition, then check each arrow’s direction.'
    }
  ]
};
