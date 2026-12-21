// Each paper contains 19 multiple-choice questions and four fill-ins. Choice indices start at zero.
window.compShort = {
  "A": [
    {
      "skill": "Colon ranges",
      "prompt": "What is the value of `w`?",
      "code": "v = 13:-3:2;\nw = v(2:end);",
      "choices": [
        "[13 10 7 4]",
        "[10 7 4 2]",
        "[10 7 4]",
        "[10 7 4 1]"
      ],
      "answer": 2,
      "hint": "Test the next step against the lower bound before taking the slice.",
      "why": "Stepping down by 3 gives `13, 10, 7, 4`. The next value, 1, is below 2. Index 2 starts at 10 and `end` keeps the last element, 4.",
      "source": "Week 9–10 · week9_10.m, lines 15–17 and 54–59",
      "topic": "MATLAB"
    },
    {
      "skill": "Submatrices",
      "prompt": "Which matrix does the last line return?",
      "code": "A = [4 8 1\n     3 6 9\n     2 7 5];\nA([3 1],2:3)",
      "choices": [
        "[7 5; 8 1]",
        "[8 1; 7 5]",
        "[9 3; 5 2]",
        "[7 8; 5 1]"
      ],
      "answer": 0,
      "hint": "Write the requested row numbers down in order. Then select the columns for each row.",
      "why": "`[3 1]` requests row 3 first and row 1 second. Columns 2 and 3 of those rows give `7 5` above `8 1`.",
      "source": "Nov 24 demo · intro.m, lines 52–69",
      "topic": "MATLAB"
    },
    {
      "skill": "Maximum positions",
      "prompt": "What does `p` contain after this call?",
      "code": "A = [4 9 2; 7 3 6];\n[m,p] = max(A);",
      "choices": [
        "[7 9 6]",
        "[2 1]",
        "2",
        "[2 1 2]"
      ],
      "answer": 3,
      "hint": "Separate the two outputs. Which dimension does MATLAB search first?",
      "why": "MATLAB searches down each column. The maxima `7, 9, 6` go into `m`. Their row numbers are `2, 1, 2`, which go into `p`.",
      "source": "Nov 24 demo · func.m, lines 20–42",
      "topic": "MATLAB"
    },
    {
      "skill": "Vector products",
      "prompt": "Which expression produces the same scalar as `dot(u,v)` for these real row vectors?",
      "code": "u = [2 1 4];\nv = [3 5 2];",
      "choices": [
        "u .* v",
        "u * v'",
        "u' * v",
        "u * v"
      ],
      "answer": 1,
      "hint": "Check the dimensions of the two factors in each product.",
      "why": "Transposing `v` makes a 3 × 1 column. A 1 × 3 row times this column gives `2×3 + 1×5 + 4×2 = 19`. The element-wise product alone still has three entries.",
      "source": "Nov 24 demo · matrix.m, lines 10–18 and 32–40",
      "topic": "MATLAB"
    },
    {
      "skill": "Anonymous functions",
      "prompt": "What is the value of `y`?",
      "code": "f = @(x,k) k*x.^2 - 1;\ny = f([-2 0 3],2);",
      "choices": [
        "[15 -1 35]",
        "[-9 -1 17]",
        "[7 -1 17]",
        "An error occurs because x is a row vector."
      ],
      "answer": 2,
      "hint": "Apply the power operator before multiplication. Track how the dot affects the vector.",
      "why": "The argument `k` is 2. Squaring the entries gives `[4 0 9]`. Multiplying by 2 and subtracting 1 from each entry gives `[7 -1 17]`.",
      "source": "Week 9–10 · week9_10.m, lines 30–34 and 156–158",
      "topic": "MATLAB"
    },
    {
      "skill": "Loop tracing",
      "prompt": "What is the final value of `s`?",
      "code": "s = 0;\nfor k = [3 -2 0 4]\n    if k <= 0\n        continue\n    end\n    s = s + k;\nend",
      "choices": [
        "3",
        "5",
        "7",
        "10"
      ],
      "answer": 2,
      "hint": "For each value of `k`, decide whether execution reaches the addition.",
      "why": "The first pass adds 3. Both −2 and 0 trigger `continue`, so the loop skips the addition on those passes. The last pass adds 4, bringing `s` to 7.",
      "source": "Week 6 · Week06.m and test_continue.m",
      "topic": "MATLAB"
    },
    {
      "skill": "Formatted output",
      "prompt": "Which line appears in the Command Window?",
      "code": "a = 7 / 4;\nfprintf('V = %.2f V\\n',2*a);",
      "choices": [
        "V = 3.50 V",
        "V = 3.5 V",
        "V = 1.75 V",
        "V = 3.5000 V"
      ],
      "answer": 0,
      "hint": "Compute the argument to `fprintf`, then check the precision in the format string.",
      "why": "`a` is 1.75, so the value passed to `fprintf` is 3.5. The `.2` in `%.2f` prints two digits after the decimal point, including the trailing zero.",
      "source": "Nov 24 demo · intro.m, line 72",
      "topic": "MATLAB"
    },
    {
      "skill": "Plot styles",
      "prompt": "Starting with fresh axes, what appears after both plot calls?",
      "code": "x = 0:2;\nplot(x,x.^2,'--b')\nhold on\nplot(x,2*x,'ro')",
      "choices": [
        "Only red circles, with no line",
        "A blue dashed line and a solid red line with circles",
        "A solid blue line and unconnected red circles",
        "A blue dashed line and unconnected red circles"
      ],
      "answer": 3,
      "hint": "Read the color, line style and marker in each format string separately.",
      "why": "`--b` draws a blue dashed line. `hold on` preserves it. In `ro`, `r` selects red and `o` draws circles. A marker without a line style leaves the circles unconnected.",
      "source": "Week 9–10 · week9_10.m, lines 19–25",
      "topic": "MATLAB"
    },
    {
      "skill": "Cell indexing",
      "prompt": "What does the last expression return?",
      "code": "C = {'run', [9 4 7], 21};\nC{2}(3)",
      "choices": [
        "21",
        "7",
        "A cell containing 7",
        "An indexing error"
      ],
      "answer": 1,
      "hint": "Evaluate the braces before the parentheses.",
      "why": "`C{2}` extracts the numeric vector `[9 4 7]` from the second cell. The following `(3)` selects its third element. `C{3}` would have returned 21.",
      "source": "Nov 24 demo · week11_1.m, lines 53–59",
      "topic": "MATLAB"
    },
    {
      "skill": "Linear systems",
      "prompt": "Which command solves `A*x = b` for the two entries of the column vector `x`?",
      "code": "A = [2 1; 1 3];\nb = [7; 11];",
      "choices": [
        "x = A\\b;",
        "x = b\\A;",
        "x = A*b;",
        "x = b./A;"
      ],
      "answer": 0,
      "hint": "Keep the coefficient matrix and the right-hand side in the same order as the equation.",
      "why": "Left division `A\\b` solves the system. Check the result `[2; 3]` by substitution. The equations give `2×2 + 3 = 7` and `2 + 3×3 = 11`.",
      "source": "Nov 24 demo · week11_1.m, lines 2–16",
      "topic": "MATLAB"
    },
    {
      "skill": "Drawing transformations",
      "prompt": "A vertex uses homogeneous coordinates `[x; y; 1]`. Where does this code draw it in the xy-plane?",
      "code": "p = [2; 1; 1];\nS = [2 0 0; 0 3 0; 0 0 1];\nT = [1 0 4; 0 1 2; 0 0 1];\nq = T*S*p;",
      "choices": [
        "(12, 9)",
        "(4, 3)",
        "(6, 3)",
        "(8, 5)"
      ],
      "answer": 3,
      "hint": "Work from the point outward. Which transformation touches the point first?",
      "why": "`S*p` scales the point to `[4; 3; 1]`. Then `T` adds 4 to x and 2 to y, giving `(8, 5)`. Reversing the transformations would give `(12, 9)`.",
      "source": "Lab 7 · buildRocketGiven.m, scale and translate",
      "topic": "MATLAB"
    },
    {
      "skill": "Interpolation",
      "prompt": "What is the value of `yi` using the default interpolation method?",
      "code": "x = [0 2 6];\ny = [3 7 15];\nyi = interp1(x,y,3);",
      "choices": [
        "7",
        "9",
        "11",
        "12"
      ],
      "answer": 1,
      "hint": "Find the two sample positions on either side of 3. How far across that interval is 3?",
      "why": "The default method is linear. The query is one quarter of the way from 2 to 6, so add one quarter of the rise to 7. This gives `7 + (15 − 7)/4 = 9`.",
      "source": "Week 11 · Week11_Techniques/Week11.m, lines 1–13",
      "topic": "MATLAB"
    },
    {
      "skill": "Trapezoidal integration",
      "prompt": "What value does `trapz(x,y)` return?",
      "code": "x = [0 1 3];\ny = [2 4 6];",
      "choices": [
        "8",
        "13",
        "12",
        "16"
      ],
      "answer": 1,
      "hint": "Find each interval width before averaging its endpoint heights.",
      "why": "The widths are 1 and 2. The average heights are 3 and 5. The two trapezoids contribute `1×3 + 2×5 = 13`. Using unit widths for both would give 8.",
      "source": "Week 11 · Week11_Techniques/Week11.m, lines 104–113",
      "topic": "MATLAB"
    },
    {
      "topic": "Linked list",
      "skill": "Pointer updates",
      "prompt": "The singly linked list starts as `4 → 7 → 9 → 12`. All nodes were allocated with `new`. What remains reachable from `head` after these lines?",
      "code": "Node* p = head->next;\nNode* old = p->next;\np->next = old->next;\ndelete old;",
      "choices": [
        "4 → 9 → 12",
        "4 → 7 → 12",
        "4 → 7 → 9",
        "4 → 12"
      ],
      "answer": 1,
      "hint": "Label the nodes that `p` and `old` point to before changing any links.",
      "why": "`p` points to 7 and `old` points to 9. The assignment links 7 directly to 12. Deleting 9 then leaves the chain `4 → 7 → 12`.",
      "source": "1-7 Linked Lists · pp. 10, 27–29"
    },
    {
      "topic": "Tree",
      "skill": "Depth-first traversal",
      "prompt": "Which sequence does a left-to-right postorder traversal print?",
      "code": "       18\n      /  \\\n     8    25\n    / \\   /\n   5  12 21\n       \\\n       14",
      "choices": [
        "18 8 5 12 14 25 21",
        "5 8 12 14 18 21 25",
        "18 8 25 5 12 21 14",
        "5 14 12 8 21 25 18"
      ],
      "answer": 3,
      "hint": "Trace the subtree rooted at 8 on its own. Decide when to write 12 relative to its child.",
      "why": "Postorder visits left, right, then the node. Under 8, visit 5 and then 14 before 12, finishing at 8. The right side gives `21 25`. Write the root 18 last.",
      "source": "1-8 Trees · pp. 28–30, 37"
    },
    {
      "topic": "Vector",
      "skill": "Construction and resizing",
      "prompt": "What does this C++ code print?",
      "code": "std::vector<int> v(3, 4);\nv.push_back(9);\nv[1] = v.at(3) - v[0];\nv.pop_back();\nstd::cout << v.size() << ' ' << v[1];",
      "choices": [
        "3 5",
        "4 5",
        "3 4",
        "2 5"
      ],
      "answer": 0,
      "hint": "Draw a box for each starting element and label the indices from zero.",
      "why": "`v(3, 4)` starts with three 4s. Appending 9 puts it at index 3. The assignment stores `9 - 4 = 5` at index 1. Removing the last item leaves `[4, 5, 4]`.",
      "source": "1-5 Object-Oriented Programming · pp. 29–33"
    },
    {
      "topic": "Class",
      "skill": "Calls through a base pointer",
      "prompt": "`run()` is called once. Which two characters appear?",
      "code": "class A {\npublic:\n    virtual void f() { std::cout << 'A'; }\n    void g() { std::cout << 'a'; }\n};\nclass B : public A {\npublic:\n    void f() override { std::cout << 'B'; }\n    void g() { std::cout << 'b'; }\n};\nvoid run() {\n    B obj;\n    A* p = &obj;\n    p->f();\n    p->g();\n}",
      "choices": [
        "Aa",
        "Bb",
        "Ba",
        "Ab"
      ],
      "answer": 2,
      "hint": "For each call, check the declaration in `A` and ask whether the compiler needs the actual object type.",
      "why": "`f()` is virtual, so the `B` object supplies `B::f()` and prints `B`. The call to the nonvirtual `g()` uses the pointer’s declared type `A*`, printing `a`.",
      "source": "1-5 Object-Oriented Programming · pp. 20–23"
    },
    {
      "topic": "Testing",
      "skill": "Levels of testing",
      "prompt": "A team tests `readGrades()` and `average()` separately. Both pass. The team then feeds the output of `readGrades()` directly into `average()` and checks that the two modules agree on how missing grades are encoded. Which testing level best describes this new check?",
      "choices": [
        "Unit testing",
        "Integration testing",
        "System testing",
        "Acceptance testing"
      ],
      "answer": 1,
      "hint": "Identify what the new test examines that the two earlier tests could not check separately.",
      "why": "The isolated checks are unit tests. The new check exercises the interface between two modules, which makes it an integration test. The whole application and the customer’s acceptance criteria are outside its scope.",
      "source": "Week 13 · COMP139_Software_Testing · slides 15, 17"
    },
    {
      "topic": "UML",
      "skill": "Method signatures",
      "prompt": "Which UML entry matches this declaration in the public section of a C++ class? Use the notation from the class diagrams in lecture.",
      "code": "void setRadius(double r);",
      "choices": [
        "-setRadius(r: double): void",
        "+setRadius(r: void): double",
        "+setRadius(double): r",
        "+setRadius(r: double): void"
      ],
      "answer": 3,
      "hint": "Locate the visibility sign, the parameter type inside the parentheses and the return type outside them.",
      "why": "The `+` marks a public method. Its parameter is written `r: double`. The type after the closing parenthesis is `void` because the function returns no value.",
      "source": "1-3 Objects and Classes · p. 10 · 1-5 Object-Oriented Programming · p. 12"
    },
    {
      "skill": "Array multiplication",
      "prompt": "Fill in the single MATLAB operator that multiplies corresponding entries, giving `p = [6 20 42]`.",
      "code": "v = [2 4 6];\ni = [3 5 7];\np = v ____ i;",
      "answer": [
        ".*"
      ],
      "hint": "Check whether ordinary matrix multiplication is defined for two 1 × 3 rows.",
      "why": "`.*` multiplies matching entries. The products are `2×3`, `4×5` and `6×7`. Ordinary `*` cannot multiply these two row vectors.",
      "source": "Nov 24 demo · basics.m, lines 101–110",
      "topic": "MATLAB"
    },
    {
      "skill": "Subplot positions",
      "prompt": "Enter one digit to draw the graph in row 2, column 1 of this subplot grid.",
      "code": "figure\nsubplot(2,3,____)\nplot(1:4,[4 1 3 2])",
      "answer": [
        "4"
      ],
      "hint": "Draw the grid on paper and number its panels from the top left, moving across each row.",
      "why": "A 2 × 3 grid has positions `1, 2, 3` on the first row and `4, 5, 6` on the second. The lower-left panel is 4.",
      "source": "Nov 24 demo · basics.m, lines 54–66 and 85–98",
      "topic": "MATLAB"
    },
    {
      "topic": "C++",
      "skill": "Member functions",
      "prompt": "Enter the single C++ keyword after the parentheses that lets this getter be called on `s`.",
      "code": "class Sensor {\n    int reading;\npublic:\n    Sensor(int r) : reading(r) {}\n    int value() ____ { return reading; }\n};\n\nconst Sensor s(6);\nint result = s.value();",
      "answer": [
        "const"
      ],
      "hint": "Check how `s` is declared, then consider whether the getter needs to change it.",
      "why": "`s` is a constant object. The trailing `const` makes `value()` a const member function, so the call is valid and returns 6.",
      "source": "1-3 Objects and Classes · p. 40"
    },
    {
      "topic": "Tree",
      "skill": "Tracing a traversal",
      "prompt": "Start at the root and use left-to-right preorder. Enter the value of the fourth node visited as one integer.",
      "code": "       32\n      /  \\\n    16    48\n   /  \\   /\n  9   24 40\n   \\\n   11\n\nFourth node visited = ____",
      "answer": [
        "11"
      ],
      "hint": "Write a node’s value the first time you reach it. Complete each subtree before leaving it.",
      "why": "Preorder visits the node, then the left subtree, then the right subtree. Start with `32 16 9`. The right child of 9 is 11, so it comes fourth, before 24.",
      "source": "1-8 Trees · pp. 28–30, 37"
    }
  ],
  "B": [
    {
      "skill": "Evenly spaced samples",
      "prompt": "Which expression produces the same row vector as `t`?",
      "code": "t = linspace(-2,4,5);",
      "choices": [
        "-2:5:4",
        "-2:1.5:4",
        "-2:1.2:4",
        "-2:2:4"
      ],
      "answer": 1,
      "hint": "Count the gaps between five samples when both endpoints are included.",
      "why": "Five samples span four gaps. Each gap is `(4 − (−2))/4 = 1.5`. The values are `[-2 -0.5 1 2.5 4]`.",
      "source": "Nov 24 demo · week12_1.m, lines 24–28",
      "topic": "MATLAB"
    },
    {
      "skill": "Logical assignment",
      "prompt": "What is the final value of `a`?",
      "code": "a = [8 3 6 1];\na(a > 5) = 5;\na(2:3) = a(2:3) + 1;",
      "choices": [
        "[5 3 5 1]",
        "[5 4 5 1]",
        "[8 4 7 1]",
        "[5 4 6 1]"
      ],
      "answer": 3,
      "hint": "Write down the whole vector after the second line. Apply the slice to that updated vector.",
      "why": "The comparison selects 8 and 6, so the vector first becomes `[5 3 5 1]`. The last line adds 1 to positions 2 and 3. The earlier comparison does not run again.",
      "source": "Nov 24 demo · func.m, lines 43–48",
      "topic": "MATLAB"
    },
    {
      "skill": "Column sums",
      "prompt": "What does the final expression return?",
      "code": "A = [1 2 4; 3 5 8];\nsum(A')",
      "choices": [
        "[7 16]",
        "[4 7 12]",
        "[7; 16]",
        "23"
      ],
      "answer": 0,
      "hint": "Transpose the real matrix on paper, then add the entries in each new column.",
      "why": "The transpose has three rows and two columns. The column sums are `1+2+4 = 7` and `3+5+8 = 16`. MATLAB places them in a row.",
      "source": "Nov 24 demo · func.m, lines 32–42",
      "topic": "MATLAB"
    },
    {
      "skill": "Matrix powers",
      "prompt": "What is the value of `B`?",
      "code": "A = [2 2; 0 1];\nB = A^2;",
      "choices": [
        "[4 4; 0 1]",
        "[4 4; 0 2]",
        "[4 6; 0 1]",
        "[4 0; 6 1]"
      ],
      "answer": 2,
      "hint": "Which multiplication does the operator `^` perform on a square matrix?",
      "why": "`A^2` means `A*A`. The top-right entry is `2×2 + 2×1 = 6`. The diagonal becomes 4 and 1, and the lower-left entry stays 0. Squaring each entry with `A.^2` would give 4 at the top right.",
      "source": "Nov 24 demo · matrix.m, lines 42–44",
      "topic": "MATLAB"
    },
    {
      "skill": "Function outputs",
      "prompt": "The function below is in `parts.m`. What values does the call `[a,b] = parts(9,4)` assign?",
      "code": "function [d,s] = parts(x,y)\n    s = x + y;\n    d = x - y;\nend",
      "choices": [
        "a = 5, b = 13",
        "a = 13, b = 5",
        "a = 9, b = 4",
        "a = −5, b = 13"
      ],
      "answer": 0,
      "hint": "Compare the order of outputs in the function header with the order of assignments in its body.",
      "why": "The header returns `d` first, even though the function calculates `s` first. Thus `a` receives `9 − 4 = 5` and `b` receives `9 + 4 = 13`.",
      "source": "Week 12 demo · myFunction.m, lines 1–5",
      "topic": "MATLAB"
    },
    {
      "skill": "Early loop exit",
      "prompt": "Which pair gives the final values of `[k total]`?",
      "code": "k = 0;\ntotal = 0;\nwhile k < 5\n    k = k + 1;\n    if k == 3\n        break\n    end\n    total = total + k;\nend",
      "choices": [
        "[2 3]",
        "[3 3]",
        "[3 6]",
        "[5 12]"
      ],
      "answer": 1,
      "hint": "Locate the increment and the addition relative to `break`.",
      "why": "The first two passes add 1 and 2. On the third pass `k` reaches 3 before the test. `break` exits immediately, so the sum stays at 3.",
      "source": "Week 6 · Week06.m, lines 27–50 and test_break.m",
      "topic": "MATLAB"
    },
    {
      "skill": "Reading input",
      "prompt": "The user types `3+4` without quotes at each prompt. What are `a` and `b`?",
      "code": "a = input('First? ');\nb = input('Second? ','s');",
      "choices": [
        "a = '3+4', b = 7",
        "a = 7, b = 7",
        "a = '3+4', b = '3+4'",
        "a = 7, b = '3+4'"
      ],
      "answer": 3,
      "hint": "Which call tells MATLAB to keep the typed characters?",
      "why": "By default `input` evaluates the expression, giving the number 7. With the second argument `'s'`, it returns the three characters `3+4` exactly as entered.",
      "source": "Week 5 · Week05_IO/testInputS.m, lines 1–10",
      "topic": "MATLAB"
    },
    {
      "skill": "Integer conversion",
      "prompt": "Which values are stored in `u`?",
      "code": "u = uint8([-5 42 255 260]);",
      "choices": [
        "[251 42 255 4]",
        "[0 42 127 127]",
        "[0 42 255 255]",
        "[-5 42 255 260]"
      ],
      "answer": 2,
      "hint": "Identify the smallest and largest numbers an unsigned 8-bit integer can hold.",
      "why": "The `uint8` range runs from 0 through 255. MATLAB clips out-of-range input at the nearest endpoint, so −5 becomes 0 and 260 becomes 255.",
      "source": "Nov 24 demo · week11_1.m, lines 21–26",
      "topic": "MATLAB"
    },
    {
      "skill": "RGB arrays",
      "prompt": "What does this code display?",
      "code": "I = zeros(4,6,3,'uint8');\nI(1:2,4:6,2) = 255;\nimage(I)\naxis image",
      "choices": [
        "A red block at the upper right on black",
        "A green block at the lower left on black",
        "A green block at the upper right on black",
        "A blue block at the upper left on black"
      ],
      "answer": 2,
      "hint": "Read the three subscripts as rows, columns and color channel. Image row 1 is at the top.",
      "why": "Rows 1–2 cover the top half. Columns 4–6 cover the right half. Only channel 2, green, reaches 255 there. The remaining pixels stay black.",
      "source": "Nov 24 demo · week11_1.m, lines 66–87",
      "topic": "MATLAB"
    },
    {
      "skill": "Coordinate grids",
      "prompt": "What is the value of `Z(2,3)`?",
      "code": "[X,Y] = meshgrid([2 4 6],[1 5]);\nZ = X + 10*Y;",
      "choices": [
        "56",
        "65",
        "14",
        "An indexing error"
      ],
      "answer": 0,
      "hint": "One input supplies x-coordinates across columns and the other supplies y-coordinates down rows.",
      "why": "Each output grid has 2 rows and 3 columns. Column 3 gives `X = 6` and row 2 gives `Y = 5` at the selected point. The result is `6 + 10×5 = 56`.",
      "source": "Week 9–10 · week9_10.m, lines 87–93",
      "topic": "MATLAB"
    },
    {
      "skill": "Figures and axes",
      "prompt": "Starting with no open figures and default settings, which curves remain visible in figure 1?",
      "code": "x = 0:3;\nfigure(1)\nplot(x,x,'b')\nfigure(2)\nplot(x,x.^2,'k')\nfigure(1)\nplot(x,-x,'r')",
      "choices": [
        "Only the blue line",
        "Both blue and red lines",
        "The black curve and red line",
        "Only the red line"
      ],
      "answer": 3,
      "hint": "Track the active figure after each call. Check whether any command preserves an earlier plot.",
      "why": "The second call to `figure(1)` reselects the original figure. Its axes still have the default hold setting, so the red line replaces the blue line. The black curve stays in figure 2.",
      "source": "Week 9–10 · week9_10.m, lines 102–113",
      "topic": "MATLAB"
    },
    {
      "skill": "Polynomial fitting",
      "prompt": "Ignoring roundoff, which coefficient vector does `p` hold?",
      "code": "x = [0 1 2 3];\ny = [5 3 1 -1];\np = polyfit(x,y,1);",
      "choices": [
        "[5 -2]",
        "[-2 5]",
        "[2 5]",
        "[-2 -1]"
      ],
      "answer": 1,
      "hint": "Find the slope and the value at x = 0. MATLAB lists the coefficient of the highest power first.",
      "why": "The output drops by 2 whenever x increases by 1. At x = 0 the output is 5. The fitted line is `y = -2*x + 5`, so the coefficients are `[-2 5]`.",
      "source": "Week 11 · Week11_Techniques/Week11.m, lines 44–54",
      "topic": "MATLAB"
    },
    {
      "skill": "Finite differences",
      "prompt": "What is the value of `slope`?",
      "code": "x = [0 2 5 6];\ny = [1 7 4 8];\nslope = diff(y)./diff(x);",
      "choices": [
        "[3 -1 4]",
        "[6 -3 4]",
        "[3 1 4]",
        "[3 -1 4 0]"
      ],
      "answer": 0,
      "hint": "Make one list of changes in y and one list of changes in x. Count the intervals.",
      "why": "There are three intervals. Their y changes are `[6 -3 4]` and their widths are `[2 3 1]`. Dividing each change by its own width gives `[3 -1 4]`.",
      "source": "Week 11 · Week11_Techniques/Week11.m, lines 76–89",
      "topic": "MATLAB"
    },
    {
      "topic": "Linked list",
      "skill": "Tail deletion",
      "prompt": "Both lists store `head` and `tail` and have many nodes. What is the tight worst-case running time for deleting the tail in a singly linked list, then in a doubly linked list?",
      "choices": [
        "O(1) in both",
        "O(1) singly, O(n) doubly",
        "O(n) singly, O(1) doubly",
        "O(n) in both"
      ],
      "answer": 2,
      "hint": "Which node must become the new tail? Check how each list can reach it.",
      "why": "A singly linked node only points forward, so finding the predecessor starts at `head` and takes linear time. A doubly linked tail has a link directly to its predecessor. Updating the links then takes constant time.",
      "source": "1-7 Linked Lists · pp. 21–26, 39–40"
    },
    {
      "topic": "Tree",
      "skill": "Search paths",
      "prompt": "Insert these distinct keys in order into an empty binary search tree without rebalancing. Which existing nodes are compared, in order, when searching for 29?",
      "code": "30, 18, 42, 10, 25, 35, 49, 27",
      "choices": [
        "30 → 18 → 25 → 27",
        "30 → 18 → 10 → 25 → 27",
        "30 → 42 → 35",
        "30 → 18 → 25 → 27 → 29"
      ],
      "answer": 0,
      "hint": "Draw the tree first. At each comparison follow exactly one link. Stop when that link is null.",
      "why": "29 is below 30, above 18, above 25 and above 27. The right link from 27 is empty, so there is no comparison with a node containing 29.",
      "source": "1-8 Trees · pp. 21, 25"
    },
    {
      "topic": "Vector",
      "skill": "Checked access",
      "prompt": "What appears on the screen after this block runs?",
      "code": "std::vector<int> v;\nv.push_back(7);\nv.push_back(2);\nv.pop_back();\ntry {\n    std::cout << v.at(v.size());\n} catch (const std::out_of_range&) {\n    std::cout << 'X';\n}\nstd::cout << v.front();",
      "choices": [
        "27",
        "77",
        "X2",
        "X7"
      ],
      "answer": 3,
      "hint": "Compare the size with the highest valid index after the removal. Track where control goes next.",
      "why": "After `pop_back()` only 7 remains. `v.size()` is 1, so `at(1)` throws because only index 0 is valid. The handler prints `X`. Execution continues and `front()` prints 7.",
      "source": "Lab 7 · tasks 3–6 · 1-5 Object-Oriented Programming · pp. 31–33"
    },
    {
      "topic": "Class",
      "skill": "Object lifetime",
      "prompt": "What does one call to `demo()` print, including the characters produced when the local object leaves scope?",
      "code": "class Base {\npublic:\n    Base()  { std::cout << 'A'; }\n    ~Base() { std::cout << 'a'; }\n};\nclass Child : public Base {\npublic:\n    Child()  { std::cout << 'B'; }\n    ~Child() { std::cout << 'b'; }\n};\nvoid demo() {\n    Child x;\n}",
      "choices": [
        "ABab",
        "ABba",
        "BAab",
        "BAba"
      ],
      "answer": 1,
      "hint": "Trace construction first. Then decide which part of the object must remain available while the child is being destroyed.",
      "why": "The base constructor runs before the child constructor, printing `AB`. Destruction runs in reverse order. The child destructor prints `b` and the base destructor prints `a`.",
      "source": "1-5 Object-Oriented Programming · pp. 15–18"
    },
    {
      "topic": "Testing",
      "skill": "Selecting a test strategy",
      "prompt": "Rae picks a few scores to test a grading function using only the published grade ranges. Sam studies the full code and chooses inputs to exercise both outcomes of each `if`. Which approaches do they use?",
      "choices": [
        "Rae uses black-box testing and Sam uses white-box testing.",
        "Rae uses white-box testing and Sam uses black-box testing.",
        "Rae uses grey-box testing and Sam uses exhaustive testing.",
        "Rae uses exhaustive testing and Sam uses grey-box testing."
      ],
      "answer": 0,
      "hint": "Look at what each student needs to know to pick inputs.",
      "why": "Rae works from the public specification, which is black-box testing. Sam examines the internal decision structure to select paths, which is white-box testing.",
      "source": "Week 13 · COMP139_Software_Testing · slide 18"
    },
    {
      "topic": "UML",
      "skill": "Whole–part relationships",
      "prompt": "Each room belongs to exactly one building. In this model a room is destroyed with its building and cannot exist independently. Which connector best represents that relationship?",
      "choices": [
        "A hollow diamond at Building",
        "A filled diamond at Room",
        "A filled diamond at Building",
        "A hollow triangle at Building"
      ],
      "answer": 2,
      "hint": "Decide whether the part has an independent lifetime, then locate the whole.",
      "why": "The room depends on its building for its lifetime, which indicates composition. The filled diamond belongs at the whole, `Building`. A hollow diamond indicates aggregation.",
      "source": "Week 13 · COMP139_UML · slides 26–27"
    },
    {
      "skill": "Interior samples",
      "prompt": "Enter one MATLAB indexing keyword that excludes both endpoints for any row vector `v` with at least three entries.",
      "code": "v = [7 2 9 8 4];\ninside = v(2:____-1);",
      "answer": [
        "end"
      ],
      "hint": "The right endpoint must adjust automatically whenever the vector length changes.",
      "why": "`end` refers to the last valid index in this expression. Here `2:end-1` becomes `2:4`, selecting `[2 9 8]`.",
      "source": "Lab 9 · trapezoidalRule.m, lines 23–28",
      "topic": "MATLAB"
    },
    {
      "skill": "Plot limits",
      "prompt": "Enter the four-letter MATLAB command that sets the x-limits to −2 and 8 and the y-limits to 0 and 6 in one call.",
      "code": "plot([0 2 5],[1 4 3])\n____([-2 8 0 6])",
      "answer": [
        "axis"
      ],
      "hint": "The four bounds are ordered left, right, bottom, top.",
      "why": "`axis([xmin xmax ymin ymax])` sets both pairs of limits on the current axes. `xlim` and `ylim` each accept only their own pair.",
      "source": "Week 9–10 · week9_10.m, lines 106–110",
      "topic": "MATLAB"
    },
    {
      "topic": "C++",
      "skill": "Iterators and pointers",
      "prompt": "`Shape` has a public virtual `draw()` method. All pointers are valid. Enter the single operator that belongs between `(*it)` and `draw()`.",
      "code": "void drawAll(const std::vector<Shape*>& v) {\n    for (auto it = v.begin(); it != v.end(); ++it) {\n        (*it)____draw();\n    }\n}",
      "answer": [
        "->"
      ],
      "hint": "Identify the type of the element stored in the vector after you dereference the iterator once.",
      "why": "`*it` gives the stored `Shape*`. Use the pointer member access operator `->` to call `(*it)->draw()`. Virtual dispatch chooses the actual shape’s implementation.",
      "source": "Lab 7 · task 4 · ShapeExample/Shape.hpp"
    },
    {
      "topic": "Tree",
      "skill": "Expression trees",
      "prompt": "Evaluate this expression tree using postorder. For subtraction, use the left result minus the right result. Enter the value returned at the root as one integer.",
      "code": "         -\n        / \\\n       *   +\n      / \\ / \\\n     3  - 2  5\n       / \\\n      8   4\n\neval(root) = ____",
      "answer": [
        "5"
      ],
      "hint": "Evaluate each internal node only after calculating both child values. Start with the deepest pair of leaves.",
      "why": "Postorder gives `3 8 4 - * 2 5 + -`. The left subtree yields `3 × (8 - 4) = 12`, the right gives `2 + 5 = 7`, and the root returns `12 - 7 = 5`.",
      "source": "1-8 Trees · pp. 29, 32–34"
    }
  ]
};
