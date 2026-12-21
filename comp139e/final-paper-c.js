// Multi-select keys use zero-based choice indices. Fill-in fields follow their bracketed numbers.
window.compShort.C = [
  {
    "topic": "MATLAB",
    "lecture": 3,
    "skill": "Rounding and remainders",
    "prompt": "What does this code display?",
    "code": "a = fix(-8.9);\nb = rem(14,5);\ndisp(a + b)",
    "choices": [
      "−5",
      "−8",
      "−3",
      "−4",
      "−12",
      "4"
    ],
    "answer": 3,
    "hint": "Evaluate each function first. Which way does `fix` move a negative number?",
    "why": "`fix` drops the fractional part, giving −8. Dividing 14 by 5 leaves a remainder of 4. The displayed sum is −8 + 4 = −4.",
    "source": "Week 9–10 · week9_10.m, lines 74–75 · Nov 24 demo · func.m, lines 10–12"
  },
  {
    "topic": "MATLAB",
    "lecture": 4,
    "skill": "Find the errors",
    "prompt": "Which numbered lines cause an error? Test each line independently with the original `A`. Select all that apply.",
    "code": "A = [1 2 3; 4 5 6];\nv = A(:,end);       % 1\nv = A(0,2);         % 2\nv = A(2,4);         % 3\nA(3,2) = 8;         % 4\nv = A.^2;           % 5\nv = A*A;            % 6",
    "choices": [
      "Line 1",
      "Line 2",
      "Line 3",
      "Line 4",
      "Line 5",
      "Line 6"
    ],
    "answer": [
      1,
      2,
      5
    ],
    "hint": "Distinguish reading an entry from assigning one. Then inspect the inner dimensions in the product.",
    "why": "Line 2 uses index 0. Line 3 reads a missing fourth column. Line 6 tries to multiply a 2 × 3 matrix by a 2 × 3 matrix. Line 1 selects the last column, line 4 grows the array by assignment, and line 5 squares individual entries.",
    "source": "Nov 24 demo · basics.m, lines 12–18 and 101–110 · matrix.m, lines 32–44"
  },
  {
    "topic": "MATLAB",
    "lecture": 5,
    "skill": "One call, several curves",
    "prompt": "Which statements describe this plot? Select all that apply. Ignore rounding at zero.",
    "code": "x = 0:pi/100:2*pi;\na = [2; 3; -4];\nY = a*cos(x);\nfigure\nplot(x,Y)",
    "choices": [
      "Y has 3 rows and 201 columns.",
      "The figure shows 201 lines.",
      "The curves start at heights 2, 3 and −4.",
      "The curve that starts at −4 completes four cycles.",
      "All three curves cross zero at π/2 and 3π/2.",
      "The call fails because x is a row vector."
    ],
    "answer": [
      0,
      2,
      4
    ],
    "hint": "Work out the shape of the product. Decide whether the multiplier is inside or outside the cosine.",
    "why": "The column times the row gives three rows of 201 samples. Each row scales a single cosine cycle. At zero the scale factor is the initial height, and multiplying by any of the three factors keeps both zero crossings.",
    "source": "Chapter 5 · Plotting, slides 8–13 · week9_10.m, lines 117–136"
  },
  {
    "topic": "MATLAB",
    "lecture": 6,
    "skill": "Arguments and scope",
    "prompt": "The function `adjust` is saved in `adjust.m`. What does the calling script display?",
    "code": "% Calling script\nx = 4;\nr = adjust(x);\ndisp([x r])\n\n% File adjust.m\nfunction y = adjust(x,k)\n    arguments\n        x double\n        k double = 3\n    end\n    x = x + 1;\n    y = k*x;\nend",
    "choices": [
      "[5 15]",
      "[4 15]",
      "[4 12]",
      "[5 12]",
      "[4 5]",
      "An error because k is missing."
    ],
    "answer": 1,
    "hint": "Keep separate values of `x` inside the function and in the calling script. Look for a default value.",
    "why": "The omitted second argument defaults to 3. The function changes its local copy of `x` to 5, then returns 15. The original `x` in the script remains 4.",
    "source": "Nov 24 demo · func.m, lines 55–66 · Lab 8 · harmonicMotionArgumentValidation.m"
  },
  {
    "topic": "MATLAB",
    "lecture": 7,
    "skill": "File output",
    "prompt": "The file initially contains the text `old`. Assume all file operations succeed. What does the file contain after the script finishes? Ignore the final newline.",
    "code": "f = fopen('result.txt','w');\nfprintf(f,'x=%.1f\\n',6.27);\nfprintf('done\\n');\nfclose(f);",
    "choices": [
      "oldx=6.3",
      "x=6.2",
      "x=6.27",
      "x=6.3 followed by done on a new line",
      "x=6.3",
      "done"
    ],
    "answer": 4,
    "hint": "Check the open mode and identify the destination of each `fprintf` call.",
    "why": "Opening with `w` clears the previous contents. Only the call with file identifier `f` writes to that file, rounding 6.27 to 6.3. The other call sends `done` to the Command Window.",
    "source": "Week 5 · Week05_IO/testTXT.m, lines 1–5 · week9_10.m, lines 165–173"
  },
  {
    "topic": "MATLAB",
    "lecture": 8,
    "skill": "Logical masks",
    "prompt": "Which values does the final line display?",
    "code": "x = [-2 0 1 3 5 8];\nkeep = (x > 0 & x < 5) | (x == 8);\ndisp(x(keep))",
    "choices": [
      "[1 3 8]",
      "[0 1 3 5 8]",
      "[1 3]",
      "[0 0 1 1 0 1]",
      "[1 3 5 8]",
      "[8]"
    ],
    "answer": 0,
    "hint": "Write one true or false value above each entry, then apply that mask to the original vector.",
    "why": "The strict comparisons accept 1 and 3. The final OR includes 8. The call displays the selected entries of `x`. Displaying `keep` itself would give the logical mask.",
    "source": "Week 5 · Week05_Selection/logicalOperators.m · Nov 24 demo · func.m, lines 45–48"
  },
  {
    "topic": "MATLAB",
    "lecture": 9,
    "skill": "Loop over a matrix",
    "prompt": "What pair of values is displayed?",
    "code": "n = 0;\ns = 0;\nfor v = [2 4 7; 1 3 5]\n    n = n + 1;\n    s = s + v(2);\nend\ndisp([n s])",
    "choices": [
      "[2 7]",
      "[6 22]",
      "[3 13]",
      "[6 9]",
      "[3 9]",
      "An error on v(2)."
    ],
    "answer": 4,
    "hint": "Determine which vector MATLAB assigns to `v` on the first pass.",
    "why": "Each column becomes `v` in turn. There are three columns. Their second entries are 1, 3 and 5, so the loop ends with `n = 3` and `s = 9`.",
    "source": "Week 6 · Week06_Loop/Week06.m, lines 22–25"
  },
  {
    "topic": "MATLAB",
    "lecture": 10,
    "skill": "Equivalent linear solves",
    "prompt": "Which expressions return the column solution of `A*x = b`? Select all that apply. Ignore roundoff.",
    "code": "A = [3 1; 1 2];\nb = [7; 4];",
    "choices": [
      "A*b",
      "A\\b",
      "b\\A",
      "inv(A)*b",
      "A.^(-1)*b",
      "A^(-1)*b"
    ],
    "answer": [
      1,
      3,
      5
    ],
    "hint": "Check the shape of each result and distinguish a matrix inverse from reciprocals of entries.",
    "why": "The determinant is `3×2 − 1×1 = 5`, so `A` has an inverse. Left division and both forms of the matrix inverse give `[2; 1]`. `A.^(-1)` takes separate reciprocals. Reversing the operands of left division gives a row.",
    "source": "Week 7 · Week07_Matrix/Week07.m, lines 42–51 and 64–69"
  },
  {
    "topic": "MATLAB",
    "lecture": 11,
    "skill": "Characters and strings",
    "prompt": "What does the final line display?",
    "code": "s = \"lab\";\nc = 'lab';\ndisp([size(s) size(c)])",
    "choices": [
      "[1 3 1 3]",
      "[3 3]",
      "[1 1 1 3]",
      "[1 3 1 1]",
      "[1 1 3 1]",
      "[1 1 1 1]"
    ],
    "answer": 2,
    "hint": "Count the elements of a string array separately from the characters in its text.",
    "why": "Double quotes create one string, with size `[1 1]`. Single quotes create a row of three characters, with size `[1 3]`. The brackets join those size vectors horizontally.",
    "source": "Nov 24 demo · basics.m, lines 132–141"
  },
  {
    "topic": "MATLAB",
    "lecture": 14,
    "skill": "Indexed image colors",
    "prompt": "Which colors appear from left to right? The image uses direct color mapping.",
    "code": "map = [1 0 0; 0 1 0; 0 0 1];\nI = uint8([0 2 1]);\nfigure\nimage(I)\ncolormap(map)",
    "choices": [
      "Black, blue, green",
      "Red, green, blue",
      "Blue, green, red",
      "Black, green, red",
      "Red, green, red",
      "Red, blue, green"
    ],
    "answer": 5,
    "hint": "For an indexed image, check the numeric type before converting a pixel value to a colormap row.",
    "why": "With `uint8` data and direct mapping, 0 selects the first row. The pixel values 0, 2 and 1 select rows 1, 3 and 2. Those rows are red, blue and green.",
    "source": "Nov 24 demo · week11_2.m, lines 31–44"
  },
  {
    "topic": "MATLAB",
    "lecture": 13,
    "skill": "Polynomial evaluation",
    "prompt": "What does this code display?",
    "code": "p = [2 0 -3];\nx = [-1 0 2];\ndisp(polyval(p,x))",
    "choices": [
      "[−1 −3 5]",
      "[−5 −3 1]",
      "[−1 2 −10]",
      "[−2 0 −6]",
      "[5 −3 −1]",
      "An error because p contains zero."
    ],
    "answer": 0,
    "hint": "Write the polynomial before substituting the values of `x`. Keep the zero coefficient in its place.",
    "why": "The coefficients are in descending powers, giving `2*x^2 + 0*x − 3`. Substitution at −1, 0 and 2 gives −1, −3 and 5, in that order.",
    "source": "Nov 24 demo · week12_1.m, lines 23–30 · Week 11 · Week11_Techniques/Week11.m, lines 56–64"
  },
  {
    "topic": "MATLAB",
    "lecture": 14,
    "skill": "Graphics handles",
    "prompt": "Which statement best describes `h` after these commands?",
    "code": "figure\nh = plot(1:3,[2 5 1]);\nh.LineWidth = 3;",
    "choices": [
      "It is the number of the figure window.",
      "It is a handle to the axes containing the graph.",
      "It is the vector of plotted heights.",
      "It is a handle to the line whose width was changed.",
      "It is the scalar 3.",
      "It is a copy of the figure image."
    ],
    "answer": 3,
    "hint": "Identify which command returns the value assigned to `h`. Think about which object owns the property.",
    "why": "This call to `plot` creates one line and returns its handle. Assigning to `h.LineWidth` changes that line. `figure` and `gca` provide handles to the figure and axes respectively.",
    "source": "Week 10 · Week10_Graphics/Week10.m, lines 70–93 · week11_1.m, lines 48–52"
  },
  {
    "topic": "MATLAB",
    "lecture": 11,
    "skill": "Structure fields",
    "prompt": "Which MATLAB data structure stores related values in named fields, such as `student.name` and `student.grades`, even when the values have different types?",
    "choices": [
      "A numeric matrix",
      "A structure",
      "A character vector",
      "A logical array",
      "A cell array indexed by braces",
      "A function handle"
    ],
    "answer": 1,
    "hint": "The question is asking how MATLAB names each part of a record. Notice the access syntax.",
    "why": "A structure gives each field a name and supports dot access. For example, `student.name` can hold text and `student.grades` can hold a numeric row. A cell array uses positions to find its contents.",
    "source": "Week 9 · Week09_Arrays/Week09.m, lines 47–64 · week11_1.m, lines 41–46"
  },
  {
    "topic": "Linked list",
    "skill": "Tracing node addresses",
    "prompt": "After the last assignment, which expressions are true? Select all that apply.",
    "code": "struct Node {\n    int info;\n    Node* next;\n};\n\nNode z{18, nullptr};\nNode y{11, &z};\nNode x{2, &y};\nNode* head = &x;\n\nNode middle{7, head->next};\nhead->next = &middle;",
    "choices": [
      "head == &x",
      "head->next == &y",
      "head->next->info == 7",
      "middle.next == nullptr",
      "head->next->next->next == &z",
      "y.next == &middle"
    ],
    "answer": [
      0,
      2,
      4
    ],
    "hint": "Draw the three original nodes. Which address does the new node save before the final assignment?",
    "why": "The final chain is `x → middle → y → z`. A is true because `head` still points to `x`. B is false because the first link now points to `middle`. C is true because that node stores 7. D is false because `middle.next` saved `&y`. E is true because three links reach `z`. F is false because `y.next` still points to `z`.",
    "source": "1-7 Linked Lists · pp. 5–10, 13–14",
    "lecture": "list"
  },
  {
    "topic": "Tree",
    "skill": "Depth, level and height",
    "prompt": "What are the depth, level and height of node D, in that order? Use the lecture convention. The root is at level 1 and a leaf has height 0.",
    "code": "        A\n       / \\\n      B   C\n     / \\\n    D   E\n     \\\n      F",
    "choices": [
      "1, 2, 3",
      "2, 2, 1",
      "3, 2, 1",
      "2, 3, 1",
      "2, 3, 2"
    ],
    "answer": 3,
    "hint": "Count edges on the way down from A to D. Then count the longest path from D down to a leaf.",
    "why": "The path `A → B → D` has two edges, so the depth is 2 and the level is 3. Only one more edge leads from D to its deepest leaf F, giving height 1.",
    "source": "1-8 Trees · pp. 10–12",
    "lecture": "tree"
  },
  {
    "topic": "Vector",
    "skill": "A vector of shape pointers",
    "prompt": "`Shape::draw()` is virtual. `Circle` and `Rectangle` each override it. The same call in the loop invokes a different method according to the object at that address. What is this behaviour called?",
    "code": "Circle c;\nRectangle r;\nstd::vector<Shape*> shapes{&c, &r};\nfor (auto it = shapes.begin(); it != shapes.end(); ++it)\n    (*it)->draw();",
    "choices": [
      "Encapsulation",
      "Inheritance",
      "Function overloading",
      "Composition",
      "Abstraction",
      "Run-time polymorphism"
    ],
    "answer": 5,
    "hint": "When does the program decide which version of the virtual method to call?",
    "why": "Each `*it` is a `Shape*`. The virtual call selects `Circle::draw()` first and `Rectangle::draw()` second using the actual object type. That selection is run-time polymorphism. Inheritance describes the relationship between the classes. Overloading uses different parameter lists.",
    "source": "1-5 Object-Oriented Programming · pp. 9–12, 20–23 · Lab 7, task 4",
    "lecture": "oop"
  },
  {
    "topic": "Class",
    "skill": "Access through private inheritance",
    "prompt": "Select all labelled lines that fail to compile. Judge each line independently, assuming the other labelled lines are removed.",
    "code": "class Meter {\npublic:\n    int reading;\nprotected:\n    int offset;\nprivate:\n    int pin;\n};\n\nclass LabMeter : private Meter {\npublic:\n    void reset() {\n        reading = 0;    // A\n        offset = 0;     // B\n        pin = 0;        // C\n    }\n};\n\nint main() {\n    Meter m;\n    LabMeter lab;\n    m.reading = 2;      // D\n    lab.reading = 3;    // E\n    m.offset = 4;       // F\n}",
    "choices": [
      "Line A",
      "Line B",
      "Line C",
      "Line D",
      "Line E",
      "Line F"
    ],
    "answer": [
      2,
      4,
      5
    ],
    "hint": "Separate access from inside a derived member function from access in main. Then check the declared type of each object.",
    "why": "A and B compile because a member of `LabMeter` can use the public and protected parts of its base. C fails because `pin` is private to `Meter`. D compiles because `m` is a `Meter` and `reading` is public there. E fails because private inheritance makes `reading` private through `LabMeter`. F fails because `main` cannot access a protected member of `Meter`.",
    "source": "1-5 Object-Oriented Programming · pp. 13–14",
    "lecture": "oop"
  },
  {
    "topic": "Testing",
    "skill": "Reliability measures",
    "prompt": "A test driver requests a service 1,000 times. The service fails on three requests. Which reliability measure is estimated directly by the fraction `3 / 1000`?",
    "choices": [
      "MTTR",
      "MTBF",
      "POFOD",
      "MTTF",
      "ROCOF"
    ],
    "answer": 2,
    "hint": "Look at the units of the denominator. Did the tester count requests or measure elapsed time?",
    "why": "POFOD is the probability of failure on demand. Here the estimate is `0.003`, or 0.3% per request. ROCOF counts failures per unit of time. MTTR, MTBF and MTTF measure time to repair, between failures and to failure, respectively.",
    "source": "Week 13 · COMP139_Software_Testing · slide 7",
    "lecture": "test"
  },
  {
    "topic": "UML",
    "skill": "Use case relationships",
    "prompt": "Every checkout must verify payment. Printing a gift receipt happens only if requested. Which pair of UML relationships models these requirements? Read each relationship from the first use case to the second.",
    "choices": [
      "Checkout «extend» Verify payment. Print receipt «include» Checkout.",
      "Checkout «include» Verify payment. Print receipt «extend» Checkout.",
      "Verify payment «include» Checkout. Checkout «extend» Print receipt.",
      "Checkout «include» Print receipt. Verify payment «extend» Checkout."
    ],
    "answer": 1,
    "hint": "Identify the mandatory subtask. Then identify the optional use case that adds behaviour to an otherwise complete checkout.",
    "why": "Checkout always includes Verify payment, so the «include» arrow points to Verify payment. Print receipt is optional. Its «extend» arrow points back to the base use case, Checkout.",
    "source": "Week 13 · COMP139_UML · slide 12",
    "lecture": "uml"
  },
  {
    "topic": "MATLAB",
    "lecture": 5,
    "skill": "Draw a scaled cosine family",
    "prompt": "Complete the script to draw four cosine curves with starting heights −3, −1, 1 and 3 on one set of axes, in that order. Use 201 equally spaced samples from 0 through 2π. Enter one function name in fields 1 and 5, one integer in fields 2 and 4, one two-letter word in field 3 and one command name in field 6.",
    "code": "x = [[1]](0,2*pi,[[2]]);\nfigure\nhold [[3]]\nfor a = -3:[[4]]:3\n    y = a*[[5]](x);\n    plot(x,y,'LineWidth',2)\nend\nhold off\n[[6]]([0 7 -3 3])\ngrid on",
    "blanks": [
      {
        "answer": [
          "linspace"
        ],
        "why": "The arguments specify two endpoints and the number of samples."
      },
      {
        "answer": [
          "201"
        ],
        "why": "The third argument counts samples, including both endpoints."
      },
      {
        "answer": [
          "on"
        ],
        "why": "Keep the previous curves when each new plot is added."
      },
      {
        "answer": [
          "2"
        ],
        "why": "The increment from −3 to −1, then 1 and 3, is 2."
      },
      {
        "answer": [
          "cos"
        ],
        "why": "Cosine starts at 1 and takes its input in radians."
      },
      {
        "answer": [
          "axis"
        ],
        "why": "Set both pairs of limits together using `[xmin xmax ymin ymax]`."
      }
    ],
    "hint": "Decide which quantity controls the sample count, which controls the height, and which lets all four traces survive.",
    "why": "The loop visits four amplitudes. The common `cos(x)` factor keeps one cycle per curve and puts all zeros at π/2 and 3π/2. At π the four heights have the opposite signs.",
    "source": "Chapter 5 · Plotting, slides 8–13 · week9_10.m, lines 117–136"
  },
  {
    "topic": "MATLAB",
    "lecture": 9,
    "skill": "Count and sum passing scores",
    "prompt": "Finish `passing.m` so it counts and sums all scores greater than or equal to `cut`. Assume `scores` is a nonempty row vector. Return the count first and the sum second. Use one keyword in field 1, the two output variable names in fields 2 and 3, one built-in function name in field 4, a comparison operator in field 5 and the loop index in field 6.",
    "code": "[[1]] [ [[2]], [[3]] ] = passing(scores,cut)\n    n = 0;\n    total = 0;\n    for k = 1:[[4]](scores)\n        if scores(k) [[5]] cut\n            n = n + 1;\n            total = total + scores([[6]]);\n        end\n    end\nend",
    "blanks": [
      {
        "answer": [
          "function"
        ],
        "why": "Start a function definition with this keyword."
      },
      {
        "answer": [
          "n"
        ],
        "why": "The variable incremented by 1 is the count, returned first."
      },
      {
        "answer": [
          "total"
        ],
        "why": "The accumulator for the selected scores belongs in the second output."
      },
      {
        "answer": [
          "length",
          "numel"
        ],
        "why": "For this row vector both functions return the number of scores."
      },
      {
        "answer": [
          ">="
        ],
        "why": "A score exactly equal to the cutoff must pass."
      },
      {
        "answer": [
          "k"
        ],
        "why": "The current score has index `k`, even when earlier entries failed."
      }
    ],
    "hint": "Test the function mentally with `passing([50 80 79 90],80)`. One selected score equals the cutoff.",
    "why": "The loop examines every score and updates both outputs only on a pass. With `[50 80 79 90]` and cutoff 80, the selected scores are 80 and 90, so the outputs are 2 and 170.",
    "source": "Week 6 · Week06_Loop/Week06.m, lines 12–19 · Week 4 · testInputOutput.m"
  },
  {
    "topic": "C++",
    "skill": "Complete the vector program",
    "prompt": "Fill each blank with one C++ identifier. Omit parentheses and angle brackets. Follow the comments so the program prints `3 8`.",
    "code": "#include <iostream>\n#include <[[1]]>\nusing namespace [[2]];\n\nint main() {\n    vector<int> v{4, 6};\n    v.[[3]](9);                 // append 9\n    v.[[4]](v.begin() + 1, 8);  // put 8 before 6\n    v.[[5]]();                  // remove the last item\n    cout << v.[[6]]() << ' '    // number of elements\n         << v.[[7]](1) << endl; // checked access at index 1\n}",
    "blanks": [
      {
        "answer": [
          "vector"
        ],
        "why": "The standard header `<vector>` declares `std::vector`."
      },
      {
        "answer": [
          "std"
        ],
        "why": "`vector`, `cout` and `endl` belong to the standard namespace."
      },
      {
        "answer": [
          "push_back",
          "emplace_back"
        ],
        "why": "Appending 9 gives `[4, 6, 9]`. For an integer, `emplace_back` also works."
      },
      {
        "answer": [
          "insert",
          "emplace"
        ],
        "why": "`begin() + 1` points to 6. Inserting before it gives `[4, 8, 6, 9]`. Here `emplace` also works."
      },
      {
        "answer": [
          "pop_back"
        ],
        "why": "Removing the last item leaves `[4, 8, 6]`."
      },
      {
        "answer": [
          "size"
        ],
        "why": "`size()` counts the three stored elements. Capacity may be larger."
      },
      {
        "answer": [
          "at"
        ],
        "why": "`at(1)` checks the bounds and returns the second element, 8."
      }
    ],
    "hint": "Trace the vector after each edit before filling in the two output calls. The brackets, dots and parentheses are already in place.",
    "why": "The three edits change `[4, 6]` to `[4, 6, 9]`, then `[4, 8, 6, 9]`, then `[4, 8, 6]`. Its size is 3 and its element at index 1 is 8.",
    "source": "1-5 Object-Oriented Programming · pp. 29–33 · Lab 7, task 3",
    "lecture": "oop"
  },
  {
    "topic": "Tree",
    "skill": "Complete three traversal traces",
    "prompt": "Fill the missing values in all three traversals of the same tree. Visit the left subtree before the right subtree. Enter one integer in each blank.",
    "code": "          40\n         /  \\\n       16    55\n      /  \\  /  \\\n     7   25 49  80\n      \\\n      12\n\nPreorder   40 16 7 [[1]] 25 [[2]] 49 80\nInorder    7 12 [[3]] 25 40 [[4]] 55 80\nPostorder  12 [[5]] 25 16 49 [[6]] 55 40",
    "blanks": [
      {
        "answer": [
          "12"
        ],
        "why": "Preorder visits 7, then its right child 12, before returning to 16."
      },
      {
        "answer": [
          "55"
        ],
        "why": "After finishing the subtree rooted at 16, preorder visits the right subtree’s root 55 first."
      },
      {
        "answer": [
          "16"
        ],
        "why": "Inorder places 16 after its left subtree `7 12` and before 25."
      },
      {
        "answer": [
          "49"
        ],
        "why": "The left child of 55 is 49. Inorder visits it before 55."
      },
      {
        "answer": [
          "7"
        ],
        "why": "Postorder visits the only child 12, then its parent 7."
      },
      {
        "answer": [
          "80"
        ],
        "why": "In the right subtree, postorder visits 49 and 80 before 55."
      }
    ],
    "hint": "For each subtree, decide whether the parent is visited before both children, between them or after both.",
    "why": "Preorder visits the parent before its children, inorder visits it between subtrees and postorder visits it last. Apply the same rule at every node, including 7 with its single right child.",
    "source": "1-8 Trees · pp. 28–30, 37",
    "lecture": "tree"
  }
];
