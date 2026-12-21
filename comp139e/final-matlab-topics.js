// Labels follow the original question order in matlab-bank.js. Practice links use paper and question number.
window.finalMatlabTopics = {
  "basics": {
    "name": "MATLAB basics",
    "labels": [
      "What MATLAB means",
      "First character of names",
      "Reserved keywords",
      "Percent sign in names",
      "Clear the Command Window",
      "Shadowing built-in functions",
      "Check with isvarname"
    ],
    "notes": [
      "MATLAB stands for MATrix LABoratory. Start names with a letter, then use letters, digits or `_`.",
      "`isvarname(\"rate_2\")` returns true, but `isvarname(\"for\")` returns false because `for` is a keyword. `%` starts a comment.",
      "`clc` clears the Command Window, `clear x` removes the variable `x`, and `close all` closes figures. A variable called `sum` takes priority over the built-in function."
    ],
    "prompt": "What does `disp` show at the end of this script?",
    "code": "sum = [6 14];\nclc\na = sum(2);\nclear sum\nb = sum([3 8]);\ndisp([a b])",
    "choices": [
      "`[2 11]`",
      "`[14 11]`",
      "`[20 11]`",
      "An error at `sum(2)`"
    ],
    "answer": 1,
    "why": "`clc` leaves the vector in memory, so `sum(2)` reads its second entry, 14. After `clear sum`, the built-in function adds 3 and 8 to give 11.",
    "practice": []
  },
  "vectors": {
    "name": "Vectors & indexing",
    "labels": [
      "Slice a column",
      "Build rows on one line",
      "Colon or linspace",
      "Compare rounding functions",
      "Spot invalid names",
      "Size a coordinate grid",
      "Stack equal-width rows",
      "Assignment direction",
      "Convert radians to degrees"
    ],
    "notes": [
      "`2:3:12` stops at 11 because the next step reaches 14. `linspace(2,12,6)` uses five gaps of width 2.",
      "In `A = [1 2; 3 4]` the semicolon starts the second row. `A(1:2,2)` returns `[2; 4]`, a column.",
      "`meshgrid(x,y)` gives two grids with `length(y)` rows and `length(x)` columns. For angles, `rad2deg(pi/3)` gives 60."
    ],
    "prompt": "What is the value of `v`? Keep track of whether the result is a row or a column.",
    "code": "[X,Y] = meshgrid([2 5 8 11],[3 6 9]);\nv = X(2:3,3) + Y(2:3,3);",
    "choices": [
      "`[14 17]`",
      "`[11; 14]`",
      "`[17; 20]`",
      "`[14; 17]`"
    ],
    "answer": 3,
    "why": "The third column of `X` contains 8 in every row, and rows 2 and 3 of `Y` contain 6 and 9. Adding the two column slices gives `[8+6; 8+9]`.",
    "practice": [
      "A-1",
      "A-2",
      "B-10",
      "C-2"
    ]
  },
  "plots": {
    "name": "Plotting",
    "labels": [
      "Match line and markers",
      "Title a plot",
      "Label the horizontal axis",
      "Locate a subplot",
      "Stack curves in a matrix",
      "Set axis limits",
      "Quote a marker",
      "Combine 3D plots",
      "Count figure windows"
    ],
    "notes": [
      "`plot(x,y,\":ok\")` draws a dotted black line with circles. A marker alone such as `\"*\"` gives separate points, and the style needs quotes.",
      "`subplot(2,3,5)` selects the middle panel of the bottom row. `axis([0 8 -2 2])` sets the horizontal limits first, then the vertical limits.",
      "`figure(2)` selects or creates figure 2, and `hold on` keeps lines on the current axes. For two rows of five samples, `plot(1:5,Y)` draws both rows."
    ],
    "prompt": "Start with no open figures and default settings. How many plotted lines remain in the left and right panels after the last `plot` call?",
    "code": "x = 1:4;\nfigure(3)\nsubplot(1,2,1)\nplot(x,[x; 3*x])\nsubplot(1,2,2)\nplot(x,x)\nplot(x,-x)",
    "choices": [
      "`2` left, `1` right",
      "`1` left, `2` right",
      "`2` left, `2` right",
      "`4` left, `1` right"
    ],
    "answer": 0,
    "why": "The two rows of `[x; 3*x]` each match the four x-values and produce two lines in the left panel. The right panel has no `hold on`, so its final line replaces the first one.",
    "practice": [
      "A-8",
      "A-21",
      "B-11",
      "C-3"
    ]
  },
  "functions": {
    "name": "Functions",
    "labels": [
      "Track an unchanged input",
      "Capture the second output",
      "Count function inputs",
      "Local function priority",
      "Declare multiple outputs",
      "Supply required arguments",
      "Convert linspace to steps",
      "Add local helpers",
      "Benefits of functions"
    ],
    "notes": [
      "`round(x)` leaves `x` unchanged unless you assign the result. In `f([2 4],7)` the vector counts as one input, so the call passes two arguments.",
      "In `[a,b] = f(x)`, the second output goes to `b` regardless of its name. Write `[~,b] = f(x)` to ignore the first result.",
      "A file can contain local helpers that take priority over built-ins of the same name in that file. Test required inputs with an explicit call such as `f(7)`."
    ],
    "prompt": "The function is saved in `splitValue.m`. What does `disp` show in the calling script?",
    "code": "% Calling script\nx = 7;\n[~,p] = splitValue(x);\nq = splitValue(x);\ndisp([x p q])\n\n% File splitValue.m\nfunction [a,b] = splitValue(x)\n    x = x - 2;\n    b = 3*x;\n    a = x + 1;\nend",
    "choices": [
      "`[5 15 6]`",
      "`[7 6 15]`",
      "`[7 15 6]`",
      "`[7 15 15]`"
    ],
    "answer": 2,
    "why": "Each call changes its local `x` to 5, then computes `b = 15` and `a = 6`. The script keeps `x = 7`, takes the second result for `p` and the first for `q`.",
    "practice": [
      "A-5",
      "B-5",
      "C-4",
      "C-21"
    ]
  },
  "logic": {
    "name": "Logic & input",
    "labels": [
      "Decisions with Boolean logic",
      "Print fixed decimal places",
      "Print a newline",
      "Evaluate typed input",
      "Read a menu choice",
      "Trace nested conditions",
      "Match flowchart symbols",
      "Chained comparisons",
      "Arithmetic with logical values",
      "Order of operations"
    ],
    "notes": [
      "`input(\"x\")` evaluates `2+3` as 5, while `input(\"x\",\"s\")` keeps the typed characters. `menu` returns the chosen button number starting at 1.",
      "In `fprintf(\"%5.3f\\n\",2.5)`, 5 is the minimum field width and 3 counts decimal places. The output is `2.500` followed by a newline.",
      "Arithmetic comes before comparisons, and `a<b<c` evaluates as `(a<b)<c`. For a scalar range test use `a<b && b<c`."
    ],
    "prompt": "What number does `disp` show after evaluating the two tests?",
    "code": "x = 6;\np = 2 < x < 5;\nq = (2 < x) && (x < 5);\ndisp(2*p + q)",
    "choices": [
      "`0`",
      "`1`",
      "`2`",
      "`3`"
    ],
    "answer": 2,
    "why": "In `p`, the first comparison gives 1, so the second comparison is `1 < 5`, which is true. In `q`, the test `6 < 5` fails, so the total is `2*1 + 0 = 2`.",
    "practice": [
      "A-7",
      "B-7",
      "C-5",
      "C-6"
    ]
  },
  "loops": {
    "name": "Loops",
    "labels": [
      "Skip with continue",
      "Detect an infinite loop",
      "Trace an inclusive range",
      "Update before adding",
      "Fill skipped indices",
      "Stop at break",
      "Sum a scaled vector",
      "Choose the loop decrement",
      "Print rows with nested loops",
      "Count scaled vector passes"
    ],
    "notes": [
      "`for k = (1:3)*4` visits 4, 8 and 12 in three passes. For a matrix, `for` takes one column per pass.",
      "`while` checks its condition before each pass. `continue` skips the rest of that pass and `break` exits the innermost loop.",
      "If `v` does not exist, `v(3) = 9` creates `[0 0 9]`. Trace the index at the moment of assignment to find any gaps."
    ],
    "prompt": "What does the final `disp` show? Assume `v` does not exist before the loop.",
    "code": "for k = 2:2:6\n    if k == 4\n        continue\n    end\n    v(k) = k/2;\nend\ndisp(v)",
    "choices": [
      "`[1 3]`",
      "`[0 1 0 0 0 3]`",
      "`[0 1 0 2 0 3]`",
      "`[0 1]`"
    ],
    "answer": 1,
    "why": "Only `k = 2` and `k = 6` reach the assignment, so positions 2 and 6 receive 1 and 3. MATLAB fills the skipped positions of the growing numeric vector with zeros.",
    "practice": [
      "A-6",
      "B-6",
      "C-7",
      "C-21"
    ]
  },
  "matrices": {
    "name": "Matrices & data",
    "labels": [
      "Dot product or array product",
      "Count bytes for doubles",
      "Extract cell contents",
      "Expand a determinant",
      "Reverse element-wise products",
      "Solve a linear system",
      "Compare transpose dimensions",
      "Index a structure field",
      "Distinguish characters and strings",
      "Add to a character"
    ],
    "notes": [
      "For real rows `u` and `v` of equal length, `dot(u,v)` sums the entries of `u.*v`. A default double uses 8 bytes per value.",
      "`det([a b; c d])` is `a*d-b*c`. For a 3 × 3 matrix, multiply each first-row entry by the 2 × 2 determinant left after deleting its row and column. Add, subtract, then add. For a nonsingular square `A`, solve `A*x=b` with `A\\b` or `inv(A)*b`.",
      "`C(2)` keeps the cell and `C{2}` extracts its contents. `'ab'` is a two-character vector, while `\"ab\"` is one string."
    ],
    "prompt": "What does the last line display? The numeric code for `'a'` is 97.",
    "code": "s.labels = {'red','cab'};\nv = s.labels{2}(2:3);\ndisp(v + 2)",
    "choices": [
      "`\"ab2\"`",
      "`[101 99]`",
      "`'cd'`",
      "`[99 100]`"
    ],
    "answer": 3,
    "why": "Braces extract `'cab'`, and positions 2 and 3 select `'ab'`. Adding 2 to the character codes 97 and 98 produces the numeric row `[99 100]`.",
    "practice": [
      "A-4",
      "A-9",
      "C-8",
      "C-9"
    ]
  },
  "graphics": {
    "name": "Graphics & fitting",
    "labels": [
      "Identify graphics handles",
      "Interpolate between samples",
      "Check interpolation bounds",
      "Order affine transformations",
      "Preserve image proportions",
      "Check polynomial uniqueness",
      "Edit RGB channels",
      "Interpolate multiple points",
      "Fit a straight line",
      "Count indexed image colors"
    ],
    "notes": [
      "`interp1(x,y,q)` uses a straight line between adjacent samples by default. From (2, 4) to (6, 12), a query at 3 is one quarter of the way across, so the result is `4 + (12-4)/4 = 6`. At 6 you get 12. Outside this range you get `NaN`.",
      "`polyfit(x,y,1)` returns slope then intercept. A unique quadratic fit needs at least three distinct x-values.",
      "`axis image` preserves proportions, while `gca` returns the axes handle. With direct indexed colors, the first map row corresponds to 1 for `double` and 0 for `uint8`."
    ],
    "prompt": "Which three colors does `image` display from left to right with direct mapping? Assume `A` has its default numeric type.",
    "code": "A = [0 2 8];\nmap = [0 0 1; 1 0 0; 0 1 0];\nfigure\nimage(A)\ncolormap(map)",
    "choices": [
      "Blue, red, green",
      "Blue, green, green",
      "Black, red, white",
      "Red, green, blue"
    ],
    "answer": 0,
    "why": "The entries of `A` are doubles, so index 2 selects the second row, red. Values below 1 and above 3 use the first and last rows, giving blue on the left and green on the right.",
    "practice": [
      "A-12",
      "B-9",
      "B-12",
      "C-10"
    ]
  }
};
