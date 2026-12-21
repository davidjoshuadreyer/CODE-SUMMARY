// Each topic preserves the question numbers in the source set. Choice indices start at 0.
window.matlabBank = [
  {
    "id": "basics-1",
    "prompt": "What does MATLAB stand for?",
    "options": [
      "math library",
      "matrix library",
      "math laboratory",
      "matrix laboratory"
    ],
    "answer": 3,
    "hint": "Think of the rectangular arrays you use in MATLAB. What are they called?",
    "steps": [
      "The name joins the first three letters of MATrix and LABoratory.",
      "A matrix is a grid of numbers. MATLAB was originally designed to make calculations with matrices easier."
    ]
  },
  {
    "id": "basics-2",
    "prompt": "Which variable name is invalid in MATLAB?",
    "options": [
      "a_",
      "s",
      "6a",
      "a6"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "Check the first character of each name separately from the rest.",
    "steps": [
      "A variable name must begin with a letter. A digit or an underscore can follow it.",
      "`6a` starts with a digit. Reversing those two characters gives `a6`, which starts with a letter and is valid."
    ]
  },
  {
    "id": "basics-3",
    "prompt": "MATLAB reserves a list of keywords that you cannot use as variable names.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Imagine trying to name a variable after a word that starts a loop.",
    "steps": [
      "MATLAB reserves words such as `for`, `if` and `end` for specific roles in a program.",
      "Run `iskeyword` to see the list. For example, `iskeyword(\"for\")` returns true, so `for` cannot be a variable name."
    ]
  },
  {
    "id": "basics-4",
    "prompt": "`var%` is a valid variable name in MATLAB.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "hint": "What does MATLAB do with text that follows a percent sign in a line of code?",
    "steps": [
      "After the first letter, a variable name can contain letters, digits and underscores.",
      "The `%` starts a comment. In `var%`, MATLAB reads `var` and treats the rest of the line as a comment."
    ]
  },
  {
    "id": "basics-5",
    "prompt": "Which command clears the Command Window?",
    "options": [
      "clear",
      "close all",
      "clc",
      "clear all"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "You want to remove the text on the screen while keeping the values in your workspace.",
    "steps": [
      "`clc` cleans up the visible Command Window. If you set `x = 3` first, you can still use `x` afterward.",
      "`clear` and `clear all` remove workspace variables. `close all` closes figure windows."
    ]
  },
  {
    "id": "basics-6",
    "prompt": "Using built-in function names as variable names is good practice.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "hint": "If you create a variable called `sum`, how will MATLAB interpret `sum(2)`?",
    "steps": [
      "MATLAB looks for a variable with that name before looking for a function.",
      "After `sum = [4 9]`, the expression `sum(2)` reads the second element, `9`. Using `total` for the variable keeps `sum` available as a function."
    ]
  },
  {
    "id": "basics-7",
    "prompt": "You can check whether a variable name is allowed by using the `isvarname` command.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Think about the kind of result a function beginning with “is” usually returns.",
    "steps": [
      "Pass the proposed name as text. MATLAB checks whether it follows the naming rules and avoids keywords.",
      "`isvarname(\"a6\")` returns `1` (true). `isvarname(\"6a\")` returns `0` (false) because the first character is a digit."
    ]
  },
  {
    "id": "vectors-1",
    "prompt": "What is the value of `m(2:3, 2)`?",
    "code": "m = [3 4; 2 8; 1 6];",
    "options": [
      "[2, 1]",
      "[2; 8]",
      "[3 4]",
      "[2 8]",
      "[8; 6]"
    ],
    "codeOptions": true,
    "answer": 4,
    "hint": "Read `m(rows, columns)`. Inside the square brackets, each semicolon begins a new row.",
    "steps": [
      "The three rows of `m` are `[3 4]`, `[2 8]` and `[1 6]`.",
      "`2:3` selects rows 2 and 3. The last `2` selects the second column, giving `8` above `6`.",
      "Keep them in a column by writing `[8; 6]`. A space or comma would put them side by side."
    ],
    "trace": [
      [
        "Row",
        "Column 1",
        "Column 2"
      ],
      [
        "1",
        "3",
        "4"
      ],
      [
        "2",
        "2",
        "8 ← selected"
      ],
      [
        "3",
        "1",
        "6 ← selected"
      ]
    ]
  },
  {
    "id": "vectors-2",
    "prompt": "A two-dimensional matrix, such as a 3 × 4 matrix, can be built in a single line of code.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Think about how MATLAB separates rows inside square brackets.",
    "steps": [
      "A space or comma separates entries across a row. A semicolon starts the next row.",
      "`A = [1 2 3 4; 5 6 7 8; 9 10 11 12]` creates three rows of four entries on one line."
    ]
  },
  {
    "id": "vectors-3",
    "prompt": "Which expression cannot create `[2 3 4 5 6 7 8 9 10]`?",
    "options": [
      "2 : 1 : 10",
      "2 : 10",
      "linspace(2, 10, 9)",
      "linspace(2, 10, 10)"
    ],
    "codeOptions": true,
    "answer": 3,
    "hint": "Count the entries, including both endpoints. Compare that count with the last argument of each `linspace` call.",
    "steps": [
      "From 2 through 10 there are `10 - 2 + 1 = 9` numbers. Both colon expressions step by 1.",
      "The third argument of `linspace` sets the number of values. Nine values create eight gaps, each of width `(10 - 2)/8 = 1`.",
      "Requesting 10 values makes nine gaps of width `8/9`. The result has an extra entry and the wrong spacing."
    ]
  },
  {
    "id": "vectors-4",
    "prompt": "Which expression is not equal to 3?",
    "options": [
      "round(3.4)",
      "fix(3.2)",
      "ceil(3.1)",
      "floor(3.9)"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "Consider which direction each function moves a positive decimal on a number line.",
    "steps": [
      "`round(3.4)` goes to the nearest integer, `3`. `fix(3.2)` moves toward zero, also giving `3`.",
      "`floor(3.9)` rounds down to `3`. `ceil(3.1)` rounds up to `4` even though 3.1 is close to 3."
    ]
  },
  {
    "id": "vectors-5",
    "prompt": "Which names are invalid MATLAB variable names? Select all that apply.",
    "options": [
      "Youtube",
      "2ndChoice",
      "A_n",
      "rad%deg",
      "totallyNormal",
      "one level",
      "Québec"
    ],
    "codeOptions": true,
    "answer": [
      1,
      3,
      5,
      6
    ],
    "hint": "Check the first character, then look for spaces, punctuation and letters outside A–Z or a–z.",
    "steps": [
      "`2ndChoice` begins with a digit. `rad%deg` contains the comment marker `%`, and `one level` contains a space.",
      "`Québec` contains `é`. MATLAB variable names use the unaccented letters A–Z and a–z. You could use `Quebec` as a name and keep `\"Québec\"` as its text value.",
      "`Youtube`, `A_n` and `totallyNormal` all start with letters. An underscore after the first letter and a change in capitalization are both allowed."
    ]
  },
  {
    "id": "vectors-6",
    "prompt": "`X` and `Y` have the same size after this code runs.",
    "code": "x = 1 : 4;\ny = 1 : 10;\n[X, Y] = meshgrid(x, y);",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Imagine a grid with one column for every x-coordinate and one row for every y-coordinate.",
    "steps": [
      "There are 4 x-values and 10 y-values. Pairing each x with each y gives 40 grid points.",
      "`X` repeats `[1 2 3 4]` on every row. `Y` repeats the numbers 1 through 10 down every column.",
      "Both arrays have 10 rows and 4 columns. At the same position, one stores the x-coordinate and the other stores the y-coordinate."
    ]
  },
  {
    "id": "vectors-7",
    "prompt": "This code runs without an error.",
    "code": "A = 1 : 3;\nB = [A ; 4, 8]",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "hint": "Expand `A`, then count how many entries are on each side of the semicolon inside `B`.",
    "steps": [
      "`A` expands to `[1 2 3]`. The semicolon inside the brackets starts a second row, `[4 8]`.",
      "The top row has three entries and the bottom row has two. MATLAB cannot stack rows of different widths into this numeric matrix.",
      "For example, `B = [A; 4, 8, 9]` would give both rows three entries."
    ]
  },
  {
    "id": "vectors-8",
    "prompt": "`x = y;` and `y = x;` are not equivalent statements in MATLAB.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Start with `x = 2` and `y = 9`. Try each statement separately using those same initial values.",
    "steps": [
      "A single `=` copies the value on the right into the variable on the left.",
      "Starting at `x = 2` and `y = 9`, the statement `x = y` leaves both at 9. From the same starting point, `y = x` leaves both at 2.",
      "The direction matters. To test whether the two values are equal, use `x == y`."
    ]
  },
  {
    "id": "vectors-9",
    "prompt": "What does this expression return?",
    "code": "rad2deg(pi/2)",
    "options": [
      "0",
      "45",
      "90",
      "180"
    ],
    "answer": 2,
    "hint": "Start with the number of degrees in a half turn, which is π radians.",
    "steps": [
      "`rad2deg` converts radians to degrees by multiplying by `180/pi`.",
      "Substitute the angle to get `(pi/2) * (180/pi)`. The two factors of π cancel, leaving `180/2 = 90` degrees."
    ]
  },
  {
    "id": "plots-1",
    "prompt": "Which code is most likely to generate the figure shown?",
    "figure": "plot",
    "options": [
      "x = [1:9];\ny = [58.5 63.8 64.2 67.3 71.5 88.3 90.1 90.6 89.5 90.4];\nplot(x, y, '-ok')",
      "x = [1:10];\ny = [58.5 63.8 64.2 67.3 71.5 88.3 90.1 90.6 89.5 90.4];\nplot(x, y, ':ok')",
      "x = [1:10];\ny = [58.5 63.8 64.2 67.3 71.5 88.3 90.1 90.6 89.5 90.4];\nplot(x, y, 'ok')",
      "x = [1:9];\ny = [58.5 63.8 64.2 67.3 71.5 88.3 90.1 90.6 89.5 90.4];\nplot(x, y, ':ok')",
      "x = [1:10];\ny = [58.5 63.8 64.2 67.3 71.5 88.3 90.1 90.6 89.5 90.4];\nplot(x, y, '-ok')"
    ],
    "codeOptions": true,
    "answer": 1,
    "hint": "Count the points on the graph. Then look closely at the gaps between the circles and the style of the line.",
    "steps": [
      "There are ten y-values, one at each x-value from 1 through 10. `1:9` would leave one y-value without an x-coordinate.",
      "In a plot style, `:` means dotted line, `o` means circle markers and `k` means black. Together they give `':ok'`.",
      "`'ok'` alone leaves the circles unconnected. `'-ok'` connects them with a solid line."
    ]
  },
  {
    "id": "plots-2",
    "prompt": "Which command gives a title to a graph in MATLAB?",
    "options": [
      "heading()",
      "legend()",
      "plot() generates the title itself",
      "title()"
    ],
    "answer": 3,
    "hint": "Think about the text above a graph and the key used to identify individual lines. They serve different purposes.",
    "steps": [
      "After plotting, call `title(\"Speed over time\")` to put that text above the plot.",
      "`legend()` identifies individual data series. `plot()` draws the data, so you supply the title in a separate command."
    ]
  },
  {
    "id": "plots-3",
    "prompt": "Which command adds a label to the x-axis?",
    "options": [
      "hori-label()",
      "xlabel()",
      "xlabel[]",
      "horilabel()",
      "x-label[]",
      "x-label()"
    ],
    "codeOptions": true,
    "answer": 1,
    "hint": "Think about where the axis letter belongs in the function name and which brackets MATLAB uses to call a function.",
    "steps": [
      "The function name joins `x` and `label` into one word. Put the label text in parentheses, as in `xlabel(\"Time (s)\")`.",
      "The matching command for the vertical axis is `ylabel(\"Height (m)\")`. A hyphen would mean subtraction."
    ]
  },
  {
    "id": "plots-4",
    "prompt": "Which command selects the underlined subfigure in this layout?",
    "figure": "subplot",
    "options": [
      "subplot(3, 4, 8)",
      "subplot(4, 3, 7)",
      "subplot(3, 4, 7)",
      "subplot(4, 4, 8)"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "Read `subplot(rows, columns, position)`. Start counting positions at 1 in the top-left corner and move across each row.",
    "steps": [
      "The grid has 3 rows and 4 columns. These are the first two inputs.",
      "The top row holds positions 1 through 4. In the second row, count 5, 6, 7 to reach the third column.",
      "The position is 7, so the call is `subplot(3, 4, 7)`."
    ]
  },
  {
    "id": "plots-5",
    "prompt": "`plot(X, Y1, X, Y2)` and `plot(X, Z)` generate the same result.",
    "code": "X = 0 : pi/100 : 2*pi;\nY1 = cos(X)*2;\nY2 = cos(X)*3;\nZ = [Y1; Y2];",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Find the length of `X`. Then see whether each row or each column of `Z` has that many entries.",
    "steps": [
      "`X` has 201 values, including both 0 and `2*pi`. `Y1` and `Y2` each have 201 values as well.",
      "The semicolon in `[Y1; Y2]` stacks the two curves into a 2 × 201 matrix. The length of `X` matches each row.",
      "`plot(X, Z)` draws each row against `X`. The other call supplies the same two curves as separate pairs of inputs."
    ]
  },
  {
    "id": "plots-6",
    "prompt": "Which command fixes the x-axis limits at −5 and 3 and the y-axis limits at 0 and 5?",
    "options": [
      "axis(-5, 0, 3, 5)",
      "axis([-5, 3, 0, 5])",
      "axis([-5, 0, 3, 5])",
      "axis(-5, 3, 0, 5)"
    ],
    "codeOptions": true,
    "answer": 1,
    "hint": "Group both x limits together and both y limits together. How do you pass all four numbers as one vector?",
    "steps": [
      "The order for a 2-D plot is `axis([xmin xmax ymin ymax])`. The square brackets collect the four limits in one vector.",
      "The x pair is `-5, 3` and the y pair is `0, 5`. Putting them together gives `axis([-5, 3, 0, 5])`."
    ]
  },
  {
    "id": "plots-7",
    "prompt": "What happens when this code runs?",
    "code": "t=0:0.001*pi:pi/2;\nplot(t,sin(t),*);",
    "options": [
      "Error",
      "A sine curve marked by stars",
      "A star",
      "A sine curve"
    ],
    "answer": 0,
    "hint": "Look at the third argument to `plot`. Does MATLAB read that symbol as text or as an operator?",
    "steps": [
      "An unquoted `*` is the multiplication operator. By itself after a comma it has no operands, so MATLAB reports a syntax error.",
      "To draw star markers, pass the marker as text with `plot(t, sin(t), '*')`. To connect the stars with a line, use `'-*'`."
    ]
  },
  {
    "id": "plots-8",
    "prompt": "Multiple 3-D plots can be generated within the same figure window in MATLAB.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Think about a figure as a window that can contain several plotting areas.",
    "steps": [
      "A figure can hold several sets of axes. Each set can display its own 3-D plot.",
      "For example, select the left panel with `subplot(1,2,1)` and draw a surface. Select the right panel with `subplot(1,2,2)` and draw a second surface. Both stay in one figure."
    ]
  },
  {
    "id": "plots-9",
    "prompt": "Starting with no open figures, how many figure windows will this code generate?",
    "code": "x = 0 : pi/100 : 2*pi;\ny1 = cos(x * 4);\nplot(x, y1)\ny2 = sin(x);\nhold on;\nplot(x, y2);\nplot(x, 2*y1);\nplot(x, 2*y2);",
    "options": [
      "0",
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "hint": "Track the number of figure windows separately from the number of curves. Which command starts a new figure?",
    "steps": [
      "The first `plot` creates a figure because none is open. It draws `y1` in that figure.",
      "`hold on` keeps that curve on the current axes. The next three calls add `y2`, `2*y1` and `2*y2` to the same axes.",
      "There are four curves in one figure. No later command opens another window."
    ]
  },
  {
    "id": "functions-1",
    "prompt": "What is the final value of `x`?",
    "code": "x = 10;\nround(x / 3);\nx = x / 2;\nround(x);",
    "answer": "5",
    "hint": "Which lines actually assign a value to `x`?",
    "steps": [
      "`round(x / 3)` computes 3. Since the line has no `x =`, the value of `x` stays 10.",
      "`x = x / 2` takes that 10, divides it by 2 and stores 5 in `x`.",
      "The last `round(x)` also leaves `x` unchanged. Its final value is 5."
    ],
    "trace": [
      [
        "Line",
        "Computed value",
        "Stored x"
      ],
      [
        "`x = 10;`",
        "10",
        "10"
      ],
      [
        "`round(x / 3);`",
        "3",
        "10"
      ],
      [
        "`x = x / 2;`",
        "5",
        "5"
      ],
      [
        "`round(x);`",
        "5",
        "5"
      ]
    ]
  },
  {
    "id": "functions-2",
    "prompt": "Given this function header, how could you call the function and print the value of the `beta` output?",
    "code": "function [alpha, beta, gamma] = delta(epsilon)",
    "codeOptions": true,
    "options": [
      "[beta] = delta(10);\ndisp(beta);",
      "beta = delta(10);\ndisp(beta);",
      "answers = delta(10);\ndisp(answers(2));",
      "[q, r, s] = delta(10); disp(r);",
      "answers = delta(10);\ndisp(answers.beta);"
    ],
    "answer": 3,
    "hint": "Look at where `beta` appears in the output list. Which variable in the call occupies the same position?",
    "steps": [
      "The outputs come back in order. `alpha` is first, `beta` second and `gamma` third.",
      "In `[q, r, s] = delta(10)`, `q` gets the first result, `r` gets the second and `s` gets the third. So `disp(r)` prints the value of `beta`.",
      "If you write `beta = delta(10)`, MATLAB still gives you the first output. The variable name you choose cannot change its position."
    ],
    "trace": [
      [
        "Output position",
        "In the header",
        "In the call"
      ],
      [
        "1",
        "`alpha`",
        "`q`"
      ],
      [
        "2",
        "`beta`",
        "`r` ← printed"
      ],
      [
        "3",
        "`gamma`",
        "`s`"
      ]
    ]
  },
  {
    "id": "functions-3",
    "prompt": "Given this function header, which statement is the best way to invoke the function?",
    "code": "function alpha = beta(gamma, delta)",
    "codeOptions": true,
    "options": [
      "alpha = beta([-2, 50]);",
      "alpha(30, 10);",
      "beta(\"alpha\", [20, -2]);",
      "x = alpha([3, 9; -2, -2], 10);"
    ],
    "answer": 2,
    "hint": "Find the name just before the parentheses. Count each whole vector in square brackets as a single input.",
    "steps": [
      "Read the header as “call `beta` with two inputs and return a result called `alpha`.”",
      "In `beta(\"alpha\", [20, -2])`, the first input is the text `\"alpha\"`. The second is the whole vector `[20, -2]`.",
      "Compare `beta([-2, 50])`. Both numbers are inside the same brackets, so that call passes just one input."
    ],
    "trace": [
      [
        "Input",
        "Parameter",
        "Value passed"
      ],
      [
        "1",
        "`gamma`",
        "`\"alpha\"`"
      ],
      [
        "2",
        "`delta`",
        "`[20, -2]`"
      ]
    ]
  },
  {
    "id": "functions-4",
    "prompt": "What will happen if you define a sub-function with the same name as a built-in function?",
    "options": [
      "The built-in function will take precedence and your sub-function will be ignored.",
      "Your sub-function will be used in preference to the built-in function any time it is called within the same file.",
      "Both the built-in function and your sub-function will be run when the function is called.",
      "MATLAB will show an error since you cannot have two functions with the same name."
    ],
    "answer": 1,
    "hint": "Consider whether the call is inside the file that defines the sub-function or in another file.",
    "steps": [
      "A sub-function is a local function defined in the same file. When MATLAB resolves an ordinary call there, that local definition takes precedence over a built-in with the same name.",
      "For example, if the file defines its own `sum`, calling `sum(x)` in that file uses the local version. Other files can still use the built-in."
    ]
  },
  {
    "id": "functions-5",
    "prompt": "MATLAB functions can have more than one output.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Think about what square brackets on the left of a function call can hold.",
    "steps": [
      "A function can list several output variables in square brackets. For example, `function [area, perimeter] = rectangleStats(w, h)` declares two outputs.",
      "The caller can collect both results with `[a, p] = rectangleStats(3, 4)`. The first goes to `a` and the second to `p`."
    ]
  },
  {
    "id": "functions-6",
    "prompt": "Why does the “Run” button in the MATLAB IDE usually not work for testing primary function files?",
    "options": [
      "Because it does not capture the function's output arguments.",
      "Because functions can only be used as part of a larger program.",
      "Because it often isn't clear which part of the code should be run.",
      "Because it does not provide values for the function's input arguments."
    ],
    "answer": 3,
    "hint": "Imagine clicking Run on a file that defines `squareArea(side)`. What information does MATLAB need to calculate an area?",
    "steps": [
      "A header such as `function a = squareArea(side)` names the input but leaves its value up to the caller.",
      "The default Run command does not supply a value for `side`. If the function needs it, execution stops when the code tries to use it.",
      "Test with an explicit call such as `squareArea(4)` in the Command Window, or configure Run to make that call."
    ]
  },
  {
    "id": "functions-7",
    "prompt": "Which expression has the same value as `linspace(2, 10, 5)`?",
    "options": [
      "2:5:10",
      "10:-2:5",
      "2:2:10",
      "2:10:5"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "Draw five marks between the two endpoints, including both ends. How many gaps separate the marks?",
    "steps": [
      "`linspace(2, 10, 5)` asks for five equally spaced values starting at 2 and ending at 10.",
      "Five values leave four gaps. The step is `(10 - 2) / 4 = 2`.",
      "The colon form is `start:step:end`. Using `2:2:10` gives `[2 4 6 8 10]`."
    ],
    "trace": [
      [
        "Point",
        "Value",
        "Change"
      ],
      [
        "1",
        "2",
        "—"
      ],
      [
        "2",
        "4",
        "+2"
      ],
      [
        "3",
        "6",
        "+2"
      ],
      [
        "4",
        "8",
        "+2"
      ],
      [
        "5",
        "10",
        "+2"
      ]
    ]
  },
  {
    "id": "functions-8",
    "prompt": "MATLAB program files can contain more than one function.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Think about where you could put a helper function used only by the main calculation.",
    "steps": [
      "A MATLAB function file can start with a main function and include local helper functions below it.",
      "For example, `report.m` could define `report` and a helper called `formatRow`. Code in that file can call the helper directly."
    ]
  },
  {
    "id": "functions-9",
    "prompt": "What is NOT one of the benefits of code that is written using functions?",
    "options": [
      "It allows parts of the code to be reused for other programs.",
      "It is easier to test and maintain.",
      "It is more expressive and easier to understand.",
      "It runs faster and more efficiently."
    ],
    "answer": 3,
    "hint": "Imagine moving the same calculation into a clearly named function. What changes about the work the computer has to do?",
    "steps": [
      "A named function lets you reuse a calculation, test it separately and make its purpose clearer to a reader.",
      "Moving a calculation into a function can leave the amount of computation unchanged. Faster execution is not guaranteed."
    ]
  },
  {
    "id": "logic-1",
    "prompt": "Why is Boolean logic useful in programming?",
    "options": [
      "Logical operations can be used to make decisions based on input data.",
      "Programs are easier to understand when they only use boolean values.",
      "All digital computation is fundamentally based on 1's and 0's (true and false).",
      "Logical operations are very fast to compute."
    ],
    "answer": 0,
    "hint": "Think of a program that gives one message for a passing grade and another for a failing grade.",
    "steps": [
      "A comparison such as `score >= 50` returns a logical value, either true or false.",
      "An `if` statement uses that result to choose which instructions run. Changing the input can change the program’s decision."
    ]
  },
  {
    "id": "logic-2",
    "prompt": "Complete the printed output `Some example output is _____`. Enter only the number, exactly as displayed.",
    "code": "fprintf('Some example output is %5.3f \\n', 3.5)",
    "answer": "3.500",
    "exact": true,
    "hint": "Read the digits before and after the decimal point in the format code separately. They control different things.",
    "steps": [
      "In `%5.3f`, `f` prints a fixed-point number. The `.3` requests three digits after the decimal point.",
      "`3.5` needs two trailing zeros to become `3.500`. That already takes five characters, including the decimal point, so the minimum width of 5 adds no padding.",
      "The `\\n` moves the cursor to the next line after the output."
    ]
  },
  {
    "id": "logic-3",
    "prompt": "Which of the following allows `fprintf` to switch to a new line?",
    "options": [
      "\\n",
      "/t",
      "/n",
      "\\t"
    ],
    "codeOptions": true,
    "answer": 0,
    "hint": "Look closely at both the direction of the slash and the letter after it.",
    "steps": [
      "Inside a format string, a backslash begins an escape sequence. The `n` in `\\n` stands for newline.",
      "For example, `fprintf(\"A\\nB\")` prints A on the first line and B on the next. `\\t` inserts a tab on the same line."
    ]
  },
  {
    "id": "logic-4",
    "prompt": "What is the value of `n` if the user enters `1+1`?",
    "code": "n = input(\"Enter an expression\")",
    "answer": "2",
    "hint": "Does this call ask MATLAB to evaluate the input or to keep it as text?",
    "steps": [
      "With just a prompt, `input` treats what you type as a MATLAB expression.",
      "MATLAB evaluates `1+1` and stores the number 2 in `n`. Adding the second argument `\"s\"` would keep the characters as text."
    ]
  },
  {
    "id": "logic-5",
    "prompt": "What is the value of `city` when the Victoria button is clicked?",
    "code": "city = menu('Select a city from the menu: ', 'Toronto', 'Vancouver', 'Victoria')",
    "answer": "3",
    "hint": "Separate the menu heading from the clickable options. MATLAB counts positions starting at 1.",
    "steps": [
      "The first text argument is the prompt. The buttons that follow it are Toronto, Vancouver and Victoria.",
      "`menu` returns the position of the button you click. Toronto is 1, Vancouver is 2 and Victoria is 3, so `city` becomes 3."
    ]
  },
  {
    "id": "logic-6",
    "prompt": "What message does this code display?",
    "code": "x = 4.5;\nif x > 5\n    disp(\"x is greater than 5\")\nelseif x >= 3 && x <= 5\n    if ceil(x) ~= x\n        disp(\"x is a non-integer value between 3 and 5\")\n    else\n        disp(\"x is between 3 and 5\")\n    end\nelse\n    disp(\"x is less than 3\")\nend",
    "options": [
      "x is between 3 and 5",
      "x is a non-integer value between 3 and 5",
      "x is greater than 5",
      "x is less than 3"
    ],
    "answer": 1,
    "hint": "Follow the outer conditions first. Inside the matching branch, work out `ceil(x)` before testing `~=`.",
    "steps": [
      "`4.5 > 5` is false. Both `4.5 >= 3` and `4.5 <= 5` are true, so `&&` lets MATLAB enter the `elseif` branch.",
      "`ceil(4.5)` rounds up to 5. The operator `~=` means “is different from,” so `5 ~= 4.5` is true.",
      "The inner `if` runs its first `disp` and reports that x is a non-integer value between 3 and 5."
    ]
  },
  {
    "id": "logic-7",
    "prompt": "Flowcharts use ____ to represent calculations.",
    "options": [
      "ovals",
      "diamonds",
      "rectangles",
      "parallelograms"
    ],
    "answer": 2,
    "hint": "A calculation such as `total = price * quantity` is a processing step. Which shape marks a process?",
    "steps": [
      "A rectangle represents a process, such as multiplying two numbers or updating a total.",
      "The other symbols have different jobs. An oval marks the start or end, a diamond marks a decision and a parallelogram marks input or output."
    ]
  },
  {
    "id": "logic-8",
    "prompt": "What value does the last expression return? Use `1` for true or `0` for false.",
    "code": "x = 3.5;\ny = -0.5;\nx < 45 < x",
    "answer": "1",
    "accept": [
      "true"
    ],
    "hint": "Both comparisons have the same priority. Work out the first comparison, then use its result in the second.",
    "steps": [
      "MATLAB groups this expression as `(x < 45) < x` because the two `<` operators have equal priority and run left to right.",
      "`3.5 < 45` is true. MATLAB uses that logical value as 1 in the next comparison.",
      "The remaining test is `1 < 3.5`, which is also true. The logical result is 1."
    ],
    "trace": [
      [
        "Step",
        "Test",
        "Result"
      ],
      [
        "1",
        "`3.5 < 45`",
        "True → 1"
      ],
      [
        "2",
        "`1 < 3.5`",
        "True → 1"
      ]
    ]
  },
  {
    "id": "logic-9",
    "prompt": "What number does the last expression return?",
    "code": "x = 3.5;\ny = -0.5;\n(x == y) + 1",
    "answer": "1",
    "hint": "Evaluate the equality test inside the parentheses first. What number does its logical result contribute to the sum?",
    "steps": [
      "`==` asks if two values are equal. `3.5 == -0.5` is false.",
      "In arithmetic, false contributes 0. Adding 1 gives `0 + 1 = 1`. This expression returns a number."
    ]
  },
  {
    "id": "logic-10",
    "prompt": "What value does the last expression return? Use `1` for true or `0` for false.",
    "code": "x = 3.5;\ny = -0.5;\n3 - x < x - y",
    "answer": "1",
    "accept": [
      "true"
    ],
    "hint": "Which operator has higher priority, subtraction or comparison? Group the operations before substituting the numbers.",
    "steps": [
      "MATLAB performs subtraction before comparison. Read the expression as `(3 - x) < (x - y)`.",
      "On the left, `3 - 3.5 = -0.5`. On the right, subtracting a negative gives `3.5 - (-0.5) = 4`.",
      "Compare those two results. `-0.5 < 4` is true, so the logical result is 1."
    ],
    "trace": [
      [
        "Part",
        "Expression",
        "Result"
      ],
      [
        "Left",
        "`3 - 3.5`",
        "−0.5"
      ],
      [
        "Right",
        "`3.5 - (-0.5)`",
        "4"
      ],
      [
        "Compare",
        "`-0.5 < 4`",
        "True → 1"
      ]
    ]
  },
  {
    "id": "loops-1",
    "prompt": "How many values will the loop output?",
    "code": "for i = 1:50\n    if (i > 2)\n        continue\n    else\n        disp(i);\n    end\nend",
    "options": [
      "50",
      "2",
      "3",
      "1",
      "0"
    ],
    "answer": 1,
    "hint": "Count visits to `disp(i)` separately from visits to the top of the loop.",
    "steps": [
      "For `i = 1` and `i = 2`, the test `i > 2` is false. Both passes reach `disp(i)`.",
      "For every value from 3 through 50, `continue` jumps to the next pass. The loop makes 50 passes but prints only 1 and 2."
    ]
  },
  {
    "id": "loops-2",
    "prompt": "The following loop will run forever.",
    "code": "k = 10;\nwhile k > 0\n    disp(k);\nend",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Look for any line inside the loop that could change the result of `k > 0`.",
    "steps": [
      "At the start, `k = 10`, so `k > 0` is true. The loop prints 10.",
      "`disp(k)` displays the value and leaves it unchanged. Every new check sees the same 10, so the loop continues indefinitely."
    ]
  },
  {
    "id": "loops-3",
    "prompt": "What is the output?",
    "code": "x = 4;\ny = 6;\nfor z = x:y\n    disp(z)\nend",
    "options": [
      "4\n5",
      "6\n5",
      "6\n4\n5",
      "4\n5\n6"
    ],
    "codeOptions": true,
    "answer": 3,
    "hint": "Expand `x:y` with the default step size. Check whether the sequence reaches its endpoint.",
    "steps": [
      "Substitute the starting and ending values to get `4:6`. Its default step is 1, so the sequence is `[4 5 6]`.",
      "On each pass, `disp(z)` prints one number on its own line. The lines show 4, then 5, then 6."
    ]
  },
  {
    "id": "loops-4",
    "prompt": "What is the final value of `sum`?",
    "code": "sum = 0;\ni = 1;\nwhile i < 5\n    i = i + 1;\n    sum = sum + i;\nend",
    "options": [
      "4",
      "10",
      "15",
      "14"
    ],
    "answer": 3,
    "hint": "Look closely at which happens first inside the loop. Does `i` increase before or after it is added to `sum`?",
    "steps": [
      "The first check succeeds with `i = 1`. Inside the loop, `i` becomes 2 before the addition, so the first total is 2.",
      "The next additions are 3, 4 and 5. The running totals are 2, 5, 9 and 14.",
      "The last pass starts with `i = 4` and adds 5. The next check, `5 < 5`, fails and leaves `sum = 14`."
    ],
    "trace": [
      [
        "Pass",
        "i at start",
        "i after +1",
        "Sum"
      ],
      [
        "1",
        "1",
        "2",
        "2"
      ],
      [
        "2",
        "2",
        "3",
        "5"
      ],
      [
        "3",
        "3",
        "4",
        "9"
      ],
      [
        "4",
        "4",
        "5",
        "14"
      ]
    ]
  },
  {
    "id": "loops-5",
    "prompt": "What is the final value of `a`? Assume `a` does not exist before the loop.",
    "code": "k = 1;\nwhile k < 3\n    k = k + 1;\n    a(k) = k;\nend",
    "options": [
      "[0, 2]",
      "[0, 2, 3]",
      "[1, 2, 3]",
      "[1, 2]"
    ],
    "codeOptions": true,
    "answer": 1,
    "hint": "Track the value of `k` at the moment MATLAB executes `a(k) = k`. Which index gets written first?",
    "steps": [
      "The first pass increases `k` from 1 to 2, then writes `a(2) = 2`.",
      "When MATLAB creates a numeric array this way, it fills skipped positions with zeros. The array is now `[0 2]`.",
      "The second pass writes `a(3) = 3`. The test `3 < 3` fails, leaving `[0 2 3]`."
    ]
  },
  {
    "id": "loops-6",
    "prompt": "How many times does the body of this `while` loop run?",
    "code": "x = 5;\ny = 10;\nwhile x >= 0\n    x = x - 1;\n    y = x^2;\n    if y < 8\n        break\n    end\nend",
    "answer": "3",
    "hint": "Decrease `x` before squaring it on each pass. Count the pass that executes `break`, too.",
    "steps": [
      "Pass 1 changes `x` to 4. Its square is 16, so `y < 8` is false.",
      "Pass 2 changes `x` to 3. Its square is 9, which is still above 8.",
      "Pass 3 changes `x` to 2. Its square is 4, so `break` exits the loop immediately. The body ran three times."
    ],
    "trace": [
      [
        "Pass",
        "x after −1",
        "y = x²",
        "y < 8"
      ],
      [
        "1",
        "4",
        "16",
        "False"
      ],
      [
        "2",
        "3",
        "9",
        "False"
      ],
      [
        "3",
        "2",
        "4",
        "True → stop"
      ]
    ]
  },
  {
    "id": "loops-7",
    "prompt": "What is the final value of `y`?",
    "code": "y = 0;\nfor x = [1:3] * 2\n    y = y + x;\nend",
    "options": [
      "3",
      "6",
      "12",
      "21"
    ],
    "answer": 2,
    "hint": "Expand `[1:3]` and multiply every entry by 2. Keep a running total as `x` visits those values.",
    "steps": [
      "`[1:3]` gives `[1 2 3]`. Multiplying that vector by 2 gives `[2 4 6]`.",
      "Starting at 0, the first addition gives `0 + 2 = 2`. The second gives `2 + 4 = 6`.",
      "The last pass adds 6 to the running total. The final value is `6 + 6 = 12`."
    ],
    "trace": [
      [
        "Pass",
        "x",
        "y before",
        "y after"
      ],
      [
        "1",
        "2",
        "0",
        "2"
      ],
      [
        "2",
        "4",
        "2",
        "6"
      ],
      [
        "3",
        "6",
        "6",
        "12"
      ]
    ]
  },
  {
    "id": "loops-8",
    "prompt": "Fill in the blank so that the final value of `sum` is 30.",
    "code": "k = 10;\nsum = 0\nwhile k > 0\n    sum = sum + k;\n    k = _____;\nend",
    "options": [
      "k - 4",
      "k - 2",
      "k - 1",
      "k - 3"
    ],
    "codeOptions": true,
    "answer": 1,
    "hint": "For each possible step, start at 10 and list only the positive values of `k` that the loop would add.",
    "steps": [
      "The loop adds the current `k` before reducing it. With `k = k - 2`, the values added are 10, 8, 6, 4 and 2.",
      "Those values total `10 + 8 + 6 + 4 + 2 = 30`. The next value of `k` is 0, which ends the loop.",
      "For comparison, subtracting 4 gives a total of 18, subtracting 1 gives 55 and subtracting 3 gives 22."
    ],
    "trace": [
      [
        "Pass",
        "k added",
        "Sum"
      ],
      [
        "1",
        "10",
        "10"
      ],
      [
        "2",
        "8",
        "18"
      ],
      [
        "3",
        "6",
        "24"
      ],
      [
        "4",
        "4",
        "28"
      ],
      [
        "5",
        "2",
        "30"
      ]
    ]
  },
  {
    "id": "loops-9",
    "prompt": "Which code generates the two rows of output shown here?",
    "code": "***\n***",
    "options": [
      "for i = 1 : 3\n    for j = 1 : 2\n        fprintf(\"*\")\n    end\nend",
      "for i = 1 : 3\n    for j = 1 : 2\n        fprintf(\"*\")\n    end\n    fprintf(\"\\n\")\nend",
      "for i = 1 : 2\n    for j = 1 : 3\n        fprintf(\"*\")\n    end\n    fprintf(\"\\n\")\nend",
      "for i = 1 : 2\n    for j = 1 : 3\n        fprintf(\"*\")\n    end\nend"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "Count the rows and the stars in each row separately. Check where the newline is printed.",
    "steps": [
      "`fprintf(\"*\")` prints one star and keeps the cursor on the same line. The inner loop needs three passes to print `***`.",
      "After that loop ends, `fprintf(\"\\n\")` starts the next line. Without it, all six stars would appear on one line.",
      "The outer loop repeats this whole sequence twice, giving two rows of three stars."
    ]
  },
  {
    "id": "loops-10",
    "prompt": "How many times does the body of this `for` loop run?",
    "code": "y = 0;\nfor x = [1:3] * 2\n    y = y + x;\nend",
    "options": [
      "2",
      "3",
      "6",
      "1"
    ],
    "answer": 1,
    "hint": "How does multiplying a vector by 2 affect the number of entries in the vector?",
    "steps": [
      "Expand `[1:3] * 2` to get `[2 4 6]`. Multiplication doubles each entry while keeping the vector length the same.",
      "The loop runs once for `x = 2`, once for `x = 4` and once for `x = 6`. That makes three passes."
    ]
  },
  {
    "id": "matrices-1",
    "prompt": "Given these vectors, `dot(A,B)` and `A.*B` give the same result.",
    "code": "A = [0 3 5];\nB = [-3 1 4];",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "hint": "Multiply the entries in matching positions. What does each command do with the three products?",
    "steps": [
      "The dot in `.*` tells MATLAB to multiply matching entries. The products are `0*(-3)`, `3*1` and `5*4`, giving the vector `[0 3 20]`.",
      "For these real vectors, `dot(A,B)` adds the three products. It returns a single number, `0 + 3 + 20 = 23`.",
      "The results have different sizes. One is a row of three numbers and the other is a scalar."
    ]
  },
  {
    "id": "matrices-2",
    "prompt": "How many bytes are needed to store the values in variable `A`?",
    "code": "A = [5.0, 4.6];",
    "answer": "16",
    "accept": [
      "16 bytes"
    ],
    "hint": "Count the numbers inside the brackets and identify MATLAB’s default numeric type.",
    "steps": [
      "The comma separates two numbers, `5.0` and `4.6`. MATLAB stores both as double-precision values by default.",
      "Each double uses 64 bits. Divide by 8 bits per byte to get 8 bytes per number.",
      "Two numbers use `2 × 8 = 16` bytes of data."
    ]
  },
  {
    "id": "matrices-3",
    "prompt": "Given this code, `my_cellarray(1)` and `my_cellarray{1}` are the same.",
    "code": "A = 1:3;\nB = ['abcdefg'];\nC = single([1,2,3;4,5,6]);\nmy_cellarray = {A,B,C}",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "hint": "The index is 1 in both expressions. Focus on what the two kinds of brackets select.",
    "steps": [
      "The first cell holds `A`, the numeric row vector `[1 2 3]`.",
      "Parentheses select cells. The result of `my_cellarray(1)` is a 1 × 1 cell array that still holds the vector.",
      "Curly braces extract the contents. The result of `my_cellarray{1}` is the 1 × 3 numeric vector itself. You could use it directly in a calculation."
    ]
  },
  {
    "id": "matrices-4",
    "prompt": "What is the value of `det(A)`?",
    "code": "A = [0, 1, 0; 3, 1, 0; 1, 1, 1];",
    "answer": "-3",
    "hint": "Expand the determinant along the third column. Its two zeros simplify the work.",
    "steps": [
      "The third column is `[0; 0; 1]`. Only the bottom entry contributes to the determinant, and its cofactor sign is positive.",
      "Cross out row 3 and column 3. That leaves the smaller matrix `[0 1; 3 1]`.",
      "For a 2 × 2 matrix, multiply along the main diagonal and subtract the product along the other diagonal. Here `1 × (0 × 1 − 1 × 3) = −3`."
    ]
  },
  {
    "id": "matrices-5",
    "prompt": "Given this code, `A.*B` and `B.*A` give the same result.",
    "code": "A = [12 4; 3 -5];\nB = [2 12; 0 0];",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Look closely at the dot before each multiplication sign. Try the top-left entry in both orders.",
    "steps": [
      "The operator `.*` multiplies values in matching positions. The top row becomes `[12*2 4*12]`, and both bottom entries multiply by zero.",
      "Reversing the order gives `[2*12 12*4]` on top. Each pair of numbers has the same product either way.",
      "Both results are `[24 48; 0 0]`. Ordinary matrix multiplication with `*` follows a different rule."
    ]
  },
  {
    "id": "matrices-6",
    "prompt": "Which expression cannot calculate `X` in `AX = B`?",
    "code": "A = [3 2 -1; -1 3 2; 1 -1 -1];\nB = [10; 5; -1];",
    "options": [
      "inv(A)*B",
      "B*inv(A)",
      "A\\B",
      "A^(-1)*B"
    ],
    "codeOptions": true,
    "answer": 1,
    "hint": "For a matrix product, the number of columns on the left must equal the number of rows on the right.",
    "steps": [
      "`A` and its inverse are both 3 × 3. The semicolons in `B` make it a 3 × 1 column vector.",
      "In `B*inv(A)`, the sizes are `(3 × 1)(3 × 3)`. The inner dimensions, 1 and 3, do not match, so MATLAB cannot multiply them.",
      "To isolate `X`, multiply both sides of `AX = B` on the left by the inverse of `A`. That gives `inv(A)*B`, also written `A^(-1)*B`.",
      "In MATLAB, `A\\B` solves the system directly. Here it gives `X = [-2; 5; -6]`."
    ]
  },
  {
    "id": "matrices-7",
    "prompt": "Given this code, which command will generate an error?",
    "code": "A = [-1, 0;\n      5, 4;\n      2, 1];\nB = A';",
    "options": [
      "C = A'",
      "C = (A == A)",
      "C = (A == (A')')",
      "C = (A == (A'))"
    ],
    "codeOptions": true,
    "answer": 3,
    "hint": "Count the apostrophes in each choice, including any outside a closing parenthesis. Track the shape after each one.",
    "steps": [
      "Read `=` as “store the result” and `==` as “compare matching entries.” A comparison gives 1 for each match and 0 for each mismatch.",
      "For this real matrix, an apostrophe swaps rows and columns. `A` is 3 × 2, so `A'` is 2 × 3. Storing this transpose alone is valid.",
      "In the third choice, `(A')'` transposes twice. You get `A` back. Just like `A == A`, this produces a 3 × 2 logical array of ones.",
      "In the last choice, `(A')` has only one apostrophe. MATLAB cannot compare the 3 × 2 and 2 × 3 arrays element by element because their sizes are incompatible."
    ],
    "trace": [
      [
        "Choice",
        "Right side",
        "What MATLAB compares"
      ],
      [
        "C",
        "`(A')'`",
        "3 × 2 with 3 × 2 → all true"
      ],
      [
        "D",
        "`A'`",
        "3 × 2 with 2 × 3 → size error"
      ]
    ]
  },
  {
    "id": "matrices-8",
    "prompt": "Which expression outputs `[4, 5, 6]`?",
    "code": "A = 1:3;\nB = ['abcdefg'];\nC = [1,2,3;4,5,6];\nD.some_numbers = A\nD.some_letters = B\nD.some_more_numbers = C",
    "options": [
      "D.some_numbers(2, :)",
      "D.some_more_numbers(2, :)",
      "D.C(2, :)",
      "D.some_letters(2, :)"
    ],
    "codeOptions": true,
    "answer": 1,
    "hint": "Find the variable with a second row. Which field of the structure `D` received that variable?",
    "steps": [
      "In `C`, the semicolon begins a new row. Row 1 is `[1 2 3]` and row 2 is `[4 5 6]`.",
      "The assignment `D.some_more_numbers = C` stores this matrix in a field named `some_more_numbers`. MATLAB never creates a field named `C` here.",
      "The indices `(2, :)` mean row 2 and every column. Combine them with the field name to get `D.some_more_numbers(2, :)`."
    ]
  },
  {
    "id": "matrices-9",
    "prompt": "Which two of the following are equivalent in both value and data type?",
    "code": "A = ['q', 'u', 'i', 'z']\nB = \"quiz\"\nC = 'quiz'\nD = [\"q\", \"u\", \"i\", \"z\"]",
    "options": [
      "B and D",
      "A and C",
      "A and D",
      "A and B"
    ],
    "answer": 1,
    "hint": "Check the type of quotation marks. Then count the elements MATLAB stores in each array.",
    "steps": [
      "Single quotes create character data. The brackets in `A` join four characters side by side, forming `'quiz'`.",
      "`C` writes those four characters together from the start. Both `A` and `C` are 1 × 4 character vectors.",
      "Double quotes create strings. `B` is one string containing four letters. `D` is a row of four separate strings."
    ],
    "trace": [
      [
        "Variable",
        "Type",
        "Size"
      ],
      [
        "A",
        "Character vector",
        "1 × 4"
      ],
      [
        "B",
        "String scalar",
        "1 × 1"
      ],
      [
        "C",
        "Character vector",
        "1 × 4"
      ],
      [
        "D",
        "String array",
        "1 × 4"
      ]
    ]
  },
  {
    "id": "matrices-10",
    "prompt": "What is the result of the following command?",
    "code": "'b' + 5",
    "figure": "ascii",
    "answer": "103",
    "hint": "Find lowercase `b` in the ASCII table and read its decimal code. Watch the type of value the addition returns.",
    "steps": [
      "Lowercase `b` has decimal code 98. Uppercase and lowercase letters have different codes.",
      "Adding a number to a character uses the character’s numeric code, so MATLAB computes `98 + 5 = 103`.",
      "The result is the number `103`. To display the corresponding letter `'g'`, you would need `char(103)`."
    ]
  },
  {
    "id": "graphics-1",
    "prompt": "Which of the following cannot obtain a graphics handle `h`?",
    "options": [
      "x = 1:10;\ny = x.*1.5;\nh = plot(x,y)",
      "x = 1:10;\ny = x.*1.5;\nplot(x,y)\nh = legend(\"1.5x\")",
      "figure;\nh = axis()",
      "h = figure(1);"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "A handle lets you change an object later. Look at the function directly to the right of each `h =`.",
    "steps": [
      "A graphics handle refers to an object. For example, after `h = plot(x,y)`, you can change the line color with `h.Color = 'red'`.",
      "`plot` returns a line handle, `legend` returns a legend handle and `figure(1)` returns a figure handle.",
      "In the third choice, `figure` opens a figure, but `h` receives the output of `axis()`. In 2-D that output is the numeric vector `[xmin xmax ymin ymax]`. Use `h = gca` to obtain the current axes handle."
    ]
  },
  {
    "id": "graphics-2",
    "prompt": "What is the output of the following command? Use two decimal places.",
    "code": "x = 1:5;\ny = 10:-1:6;\ninterp1(x, y, 3.5)",
    "answer": "7.50",
    "exact": true,
    "hint": "Expand both vectors. Find the two x-values on either side of 3.5 and pair each with its y-value.",
    "steps": [
      "The vectors are `x = [1 2 3 4 5]` and `y = [10 9 8 7 6]`. The middle number in `10:-1:6` makes the values decrease by one.",
      "At `x = 3` the value of y is 8. At `x = 4` the value of y is 7. The query point 3.5 lies halfway between 3 and 4.",
      "By default, `interp1` draws a straight line between those points. Halfway along it, `(8 + 7)/2 = 7.5`. Enter `7.50` to show two decimal places."
    ],
    "trace": [
      [
        "x",
        "y",
        "Source"
      ],
      [
        "3",
        "8",
        "Known point"
      ],
      [
        "3.5",
        "7.50",
        "Halfway"
      ],
      [
        "4",
        "7",
        "Known point"
      ]
    ]
  },
  {
    "id": "graphics-3",
    "prompt": "The following code can estimate the value of `y` when `x` is 20.",
    "code": "x = 0:5;\ny = [15, 10, 9, 6, 2, 0];\ninterp1(x, y, 20)",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "hint": "Check the smallest and largest x-values. Where does the query point fall relative to that interval?",
    "steps": [
      "`0:5` gives six sample positions from 0 through 5. The requested position, 20, lies beyond the last sample.",
      "Estimating between sample points is interpolation. Going beyond the known range requires extrapolation.",
      "The default linear call returns `NaN` here. To explicitly extend the last line segment, you could use `interp1(x, y, 20, 'linear', 'extrap')`."
    ]
  },
  {
    "id": "graphics-4",
    "prompt": "When applying multiple affine transformations, the order of application matters.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Try moving a point and scaling it about the origin. Repeat the same two operations in reverse order.",
    "steps": [
      "Start at `x = 2`. A translation by 3 adds 3. Scaling by 2 about the origin doubles the current coordinate.",
      "Move first and then scale. The point ends at `(2 + 3) × 2 = 10`.",
      "Scale first and then move. The point ends at `2 × 2 + 3 = 7`. Reversing the order can change the result."
    ]
  },
  {
    "id": "graphics-5",
    "prompt": "We can use `axis image` to force the correct aspect ratio when displaying an image in MATLAB.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Imagine a circle drawn on a grid of square pixels. What happens if each pixel appears wider than it is tall?",
    "steps": [
      "If horizontal units take up more screen space than vertical units, a circle in the image appears stretched into an oval.",
      "`axis image` gives one unit the same displayed length in both directions and fits the axes limits to the image. This keeps the original proportions."
    ]
  },
  {
    "id": "graphics-6",
    "prompt": "Using `polyfit(x, y, 2)` is a poor choice for these data because the polynomial is not unique.",
    "code": "x = [6, 2];\ny = [3.5, 1];",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "hint": "Write out the general equation of a degree-2 polynomial. Compare the number of unknown coefficients with the number of data points.",
    "steps": [
      "The last argument in `polyfit(x, y, 2)` asks for a quadratic, `y = ax² + bx + c`. You need to determine three coefficients.",
      "The two points are `(6, 3.5)` and `(2, 1)`. They give only two equations, `36a + 6b + c = 3.5` and `4a + 2b + c = 1`.",
      "Many parabolas pass through both points. A third point with a different x-value would determine a unique polynomial of degree at most two."
    ]
  },
  {
    "id": "graphics-7",
    "prompt": "Which code replaces the missing lines to create the blue square in the second image?",
    "code": "img = imread('landscape.png');\nsubplot(1,2,1)\nimage(img)\naxis image\nsubplot(1,2,2)\n% missing code\nimage(img)\naxis image",
    "figure": "rgb",
    "options": [
      "img(1, 1:200, 1:200) = 0;\nimg(2, 1:200, 1:200) = 0;\nimg(3, 1:200, 1:200) = 255;",
      "img(1, 1:200, 1:200) = 255;\nimg(2, 1:200, 1:200) = 0;\nimg(3, 1:200, 1:200) = 0;",
      "img(1:200, 1:200, 1) = 0;\nimg(1:200, 1:200, 2) = 0;\nimg(1:200, 1:200, 3) = 255;",
      "img(1:200, 1:200, 1) = 255;\nimg(1:200, 1:200, 2) = 0;\nimg(1:200, 1:200, 3) = 0;"
    ],
    "codeOptions": true,
    "answer": 2,
    "hint": "Which two indices control the patch’s location? Which index selects a color channel?",
    "steps": [
      "`subplot(1,2,2)` selects the right panel. The next `image(img)` displays the array after the missing lines run.",
      "Read the indices as `img(rows, columns, channel)`. Rows 1 through 200 start at the top, and columns 1 through 200 start at the left.",
      "Channels 1, 2 and 3 control red, green and blue. For this 8-bit image, 0 turns a channel off and 255 gives maximum intensity.",
      "Set the three channels in that square to `[0 0 255]`. The last choice would make a red square because it puts 255 in channel 1."
    ],
    "trace": [
      [
        "Channel",
        "Colour",
        "New value"
      ],
      [
        "1",
        "Red",
        "0"
      ],
      [
        "2",
        "Green",
        "0"
      ],
      [
        "3",
        "Blue",
        "255"
      ]
    ]
  },
  {
    "id": "graphics-8",
    "prompt": "What is the output? Use a single space to separate multiple numbers.",
    "code": "x = 0:2:10;\ny2 = [6,9,11,35,15,19];\ninterp1(x, y2, [4, 6])",
    "answer": "11 35",
    "accept": [
      "[11 35]",
      "[11, 35]",
      "11, 35",
      "11,35",
      "[11,35]"
    ],
    "hint": "Write the expanded x-vector above the y-values. The last argument gives x-coordinates to look up.",
    "steps": [
      "The step size is 2, so `x = [0 2 4 6 8 10]`. Each entry pairs with the value in the same position in `y2`.",
      "The query `4` matches the third x-value, paired with 11. The query `6` matches the fourth x-value, paired with 35.",
      "Both positions are already in the data. Return their y-values in the requested order, `11 35`."
    ],
    "trace": [
      [
        "Position",
        "x",
        "y2"
      ],
      [
        "1",
        "0",
        "6"
      ],
      [
        "2",
        "2",
        "9"
      ],
      [
        "3",
        "4",
        "11 ← selected"
      ],
      [
        "4",
        "6",
        "35 ← selected"
      ],
      [
        "5",
        "8",
        "15"
      ],
      [
        "6",
        "10",
        "19"
      ]
    ]
  },
  {
    "id": "graphics-9",
    "prompt": "What is the output of `polyfit(x, y, 1)`?",
    "code": "x = [0, 2];\ny = [5, 1];",
    "options": [
      "1 5",
      "-1 5",
      "2 5",
      "-2 5"
    ],
    "codeOptions": true,
    "answer": 3,
    "hint": "A degree-1 polynomial describes a straight line. Identify the two points and use the change in y divided by the change in x.",
    "steps": [
      "The points are `(0, 5)` and `(2, 1)`. The final argument 1 asks for a line of the form `y = mx + b`.",
      "Calculate the slope. As x increases by 2, y drops by 4, so `m = (1 − 5)/(2 − 0) = −2`.",
      "The intercept is the y-value at `x = 0`, so `b = 5`. MATLAB lists coefficients in descending powers, giving `[m b] = [-2 5]`."
    ]
  },
  {
    "id": "graphics-10",
    "prompt": "How many colors will be used to display `A`?",
    "code": "A = [1 1 1 0 0 1 1 1 1\n     1 1 1 1 1 1 1 1 1\n     1 1 1 2 2 1 1 1 1\n     1 1 1 3 3 1 1 1 1\n     1 1 1 4 5 1 1 1 1];\n\nmap = [0    1    0\n       0.8  0,   0\n       0    0    1\n       1    0.4  0];\nimage(A)\ncolormap(map)",
    "answer": "4",
    "accept": [
      "4 colors",
      "4 colours"
    ],
    "hint": "Each row of the colormap defines a color. Check which rows the values in the image can select, especially at the ends of the range.",
    "steps": [
      "Each row of `map` lists red, green and blue intensities. In order the rows are green, dark red, blue and orange.",
      "Because `A` is a double matrix, `image(A)` uses 1 for the first color, 2 for the second, 3 for the third and 4 for the fourth.",
      "Values outside the available range use the nearest endpoint. Both 0 and 1 appear green, while 4 and 5 appear orange.",
      "Each of the four rows is used at least once, so the six distinct numbers in `A` produce four colors."
    ],
    "trace": [
      [
        "Value in A",
        "Row in map",
        "Colour"
      ],
      [
        "0 or 1",
        "1",
        "Green"
      ],
      [
        "2",
        "2",
        "Dark red"
      ],
      [
        "3",
        "3",
        "Blue"
      ],
      [
        "4 or 5",
        "4",
        "Orange"
      ]
    ]
  }
];
