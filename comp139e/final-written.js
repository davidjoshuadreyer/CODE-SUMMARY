// The checklist items are practice criteria, not instructor mark allocations.
window.compWritten = {
  A: [
    {
      topic: 'C++', skill: 'Inheritance and a vector of shapes',
      prompt: 'Complete the program. A rectangle knows its width and height. A square knows its side. Both must work through the same Shape interface.',
      code: `#include <iostream>
#include <vector>

class Shape {
public:
    virtual int area() const = 0;
    virtual ~Shape() = default;
};`,
      tasks: [
        'Define Rectangle and Square as public subclasses of Shape. Give each private integer dimensions, a constructor and an override of area().',
        'In main(), construct a 3 × 4 rectangle and a square of side 5 as local objects. Use push_back to store their addresses in a single vector, rectangle first.',
        'Use begin() and end() in an iterator loop to print each area on its own line, followed by the total on a third line. Predict the output.',
        'What happens if you call shapes.at(shapes.size())? Explain why.'
      ],
      hint: 'What is the type of one vector element? Dereferencing the iterator once gives that element. Decide whether it needs a dot or an arrow.',
      solution: `class Rectangle : public Shape {
    int width, height;
public:
    Rectangle(int w, int h) : width(w), height(h) {}
    int area() const override { return width * height; }
};

class Square : public Shape {
    int side;
public:
    Square(int s) : side(s) {}
    int area() const override { return side * side; }
};

int main() {
    Rectangle r(3, 4);
    Square s(5);
    std::vector<Shape*> shapes;
    shapes.push_back(&r);
    shapes.push_back(&s);

    int total = 0;
    for (auto it = shapes.begin(); it != shapes.end(); ++it) {
        int a = (*it)->area();
        std::cout << a << '\\n';
        total += a;
    }
    std::cout << total << '\\n';
}`,
      note: 'Append this to the given code.',
      steps: [
        'The base declares area() const. Omitting const in a subclass changes the signature and leaves the class abstract.',
        'The two objects live for the whole loop. The vector holds their addresses, so there is no new or delete. Each *it is a Shape*. The virtual call selects the matching override.',
        'The lines are 12, 25 and 37. The valid indices are 0 and 1. Calling at(2) throws std::out_of_range because 2 equals the size.'
      ],
      checks: ['Both classes inherit publicly and initialize private dimensions.', 'Both area() signatures match, including const, and use the right formulas.', 'One vector holds both object addresses in order.', 'The iterator loop calls each override and prints 12, 25 and 37 on separate lines.', 'I explained why at(size()) throws std::out_of_range.'],
      source: '1-5 Object-Oriented Programming · pp. 12–17, 20–23, 29–33 · Lab 7, Shape example and vector tasks',
      link: 'workspace/reference/course/labs/139E%20-%20Lab%207.html', linkText: 'Open Lab 7'
    },
    {
      topic: 'MATLAB', skill: 'Draw and translate an outline',
      prompt: 'Write a MATLAB script that reproduces this figure. Start the solid blue house at (0, 0). Visit (4, 0), (4, 2), (2, 4) and (0, 2) in order, then close it.',
      target: 'houses',
      tasks: [
        'Store the vertices as columns of a matrix P, each column in the form [x; y; 1].',
        'Build one 3 × 3 translation matrix T and use multiplication to move the whole house 5 units right and 1 unit up. Give the new roof peak.',
        'Draw both outlines on the same axes with line width 2. Use blue solid lines with circles and red dashed lines with squares. Use equal unit lengths, a grid and the limits shown.'
      ],
      hint: 'Include the first point again at the end. For translation, work out what each row of T must do to one column of P.',
      solution: `P = [0 4 4 2 0 0;
     0 0 2 4 2 0;
     1 1 1 1 1 1];
T = [1 0 5;
     0 1 1;
     0 0 1];
Q = T * P;

figure
plot(P(1,:), P(2,:), 'b-o', 'LineWidth', 2)
hold on
plot(Q(1,:), Q(2,:), 'r--s', 'LineWidth', 2)
hold off
axis equal
axis([-1 10 -1 6])
grid on`,
      steps: [
        'Each column gives one vertex. Repeating column 1 draws the last wall. The bottom row of ones lets the last column of T add a constant to every point.',
        'Multiplying a 3 × 3 matrix by a 3 × 6 matrix returns all six transformed columns. The peak (2, 4) moves to (7, 5). Element-wise multiplication would not perform the transformation.',
        'Use row 1 for x and row 2 for y. A single plot call with both series also works. Equal unit lengths keep the roof slopes correct.'
      ],
      checks: ['Six columns close the path, with a row of ones.', 'The translation matrix adds 5 to x and 1 to y.', 'Matrix multiplication gives a peak at (7, 5).', 'Both series remain visible with the requested styles and width.', 'The grid, limits and aspect ratio match.'],
      source: 'MATLAB classroom demos · week9_10.m, lines 102–114 · Lab7/buildRocketGiven.m, steps 1–2 and translate()'
    },
    {
      topic: 'UML', skill: 'Model a many-to-many relationship',
      prompt: 'A music library stores playlists and songs. A playlist has a name and can contain zero or more songs. A song has a unique code and a title. A song may appear in any number of playlists, including none. Deleting a playlist leaves its songs in the library.',
      tasks: [
        'Draw a UML class diagram. Show private fields, types, a public name getter for Playlist and a public code getter for Song. All text fields are strings.',
        'Label the relationship and put the multiplicity at each end. Explain why removing a playlist does not remove a song.',
        'Both classes need to find the other. Write the two C++ vector member declarations using non-owning pointers. Assume another object owns the songs and playlists.'
      ],
      sketch: true, association: true,
      hint: 'For one particular song, how many playlists could you reach? Put this count beside the Playlist box. Then ask the reverse question.',
      diagram: [
        ['Playlist', ['− name: string', '− songs: vector<Song*>'], ['+ getName(): string const']],
        ['Song', ['− code: string {unique}', '− title: string', '− lists: vector<Playlist*>'], ['+ getCode(): string const']]
      ],
      solution: `class Song;
class Playlist {
    std::string name;
    std::vector<Song*> songs;
public:
    std::string getName() const { return name; }
};

class Song {
    std::string code, title;
    std::vector<Playlist*> lists;
public:
    std::string getCode() const { return code; }
};`,
      note: 'One possible translation with <string> and <vector> included. Only the two vector declarations are required for the code part.',
      steps: [
        'Identify the two independent entities. The code identifies a Song uniquely. The library must enforce that rule when it adds songs.',
        'Read each end from the opposite class. One playlist can link to zero or more songs. One song can link to zero or more playlists. Both ends say 0..*. A plain association captures this. A filled diamond would incorrectly imply exclusive ownership.',
        'Each vector stores addresses of the other type. A forward declaration lets Playlist refer to Song first. When removing a playlist, remove its links from the songs before destroying it. The library keeps the songs alive.'
      ],
      checks: ['Each class has the correct private fields, types and public getter.', 'The Song code is marked unique.', 'Both multiplicities are 0..*.', 'I drew an association and explained the independent lifetimes.', 'The two vectors point to the opposite class.'],
      source: 'Week 13 · COMP139_UML · slides 18–19, 22–27, especially the design exercise on 24–25',
      link: 'https://online.camosun.ca/d2l/le/content/347338/viewContent/5404974/View', linkText: 'Open the UML slides on D2L'
    }
  ],
  B: [
    {
      topic: 'C++', skill: 'Repair a vector of base objects',
      prompt: 'The programmer expects the second ticket to use the student price. Assume the usual iostream and vector headers and using namespace std. Trace this program before editing it.',
      code: `class Ticket {
    int price;
public:
    Ticket(int p) : price(p) {}
    virtual int cost() const { return price; }
    virtual ~Ticket() = default;
};
class Student : public Ticket {
public:
    Student(int p) : Ticket(p) {}
    int cost() const override { return Ticket::cost() / 2; }
};

int main() {
    Ticket a(12);
    Student b(20);
    vector<Ticket> v;
    v.push_back(a);
    v.push_back(b);
    for (auto it = v.begin(); it != v.end(); ++it)
        cout << it->cost() << ' ';
}`,
      tasks: [
        'Give the original output. Explain why virtual alone does not give the expected price.',
        'Rewrite main() using a vector of pointers to the existing objects. Insert another pointer to b at the front and remove the last element.',
        'Print the final costs using an iterator loop. Then print the vector size. Give the new output and explain how long the pointed-to objects live.'
      ],
      hint: 'Inspect what is actually copied by each push_back. What information survives when a derived object is copied into a base object?',
      note: 'Keep the supplied classes. Replace main() with this version.',
      solution: `int main() {
    Ticket a(12);
    Student b(20);
    vector<Ticket*> v;
    v.push_back(&a);
    v.push_back(&b);
    v.insert(v.begin(), &b);
    v.pop_back();
    for (auto it = v.begin(); it != v.end(); ++it)
        cout << (*it)->cost() << ' ';
    cout << v.size() << '\\n';
}`,
      steps: [
        'The original prints 12 20. A vector<Ticket> stores Ticket objects. Copying b into it keeps only the Ticket part, a process called slicing. Virtual dispatch sees an actual Ticket there.',
        'A vector<Ticket*> stores addresses. Starting from [&a, &b], insertion gives [&b, &a, &b]. Removing the last entry leaves [&b, &a]. Start iterating after these changes.',
        'The new output is 10 12 2. Student::cost() calls the base version and halves 20. The two local objects remain alive until main ends. Neither pointer owns its target.'
      ],
      checks: ['I predicted 12 20 and explained slicing.', 'The vector stores base pointers to the two local objects.', 'Insertion and removal leave b followed by a.', 'Dereferencing the iterator gives a pointer for the virtual call.', 'I predicted 10 12 2 and explained object lifetime.'],
      source: '1-5 Object-Oriented Programming · pp. 17, 20–23, 29–33 · Lab 7, vector operations and iterators',
      link: 'workspace/reference/course/labs/139E%20-%20Lab%207.html', linkText: 'Open Lab 7'
    },
    {
      topic: 'MATLAB', skill: 'Sketch and redraw a figure',
      prompt: 'Without running MATLAB, sketch the whole figure produced by the script. Label the horizontal positions in multiples of π/2. Treat rounding errors at zero as zero.',
      code: `x = 0:pi/2:2*pi;
y = 2*cos(x);
z = sin(x);
figure
subplot(2,1,1)
plot(x,y,'b-o')
hold on
plot(x,z,'r--s')
hold off
grid on
subplot(2,1,2)
bar(x,y.^2)`,
      tasks: ['Show every sample, marker and connecting line in the upper axes. Give all five bar heights in the lower axes.', 'What changes if you delete only the hold on line? Why is the dot in y.^2 needed?'],
      sketch: true, resultPlot: 'waves',
      challenge: 'Finally, replace just the upper panel with the six curves below. Write code using a new, finely spaced vector from 0 to 2π, one loop and the axis limits shown. Colours may vary.',
      extra: `subplot(2,1,1)
cla
u = 0:pi/100:2*pi;
hold on
for a = [1 2 3 -1 -2 -3]
    plot(u, a*cos(u))
end
hold off
axis([0 7 -3 3])
grid on`,
      hint: 'Make a five-column table for x, y and z. The plot command only sees those samples. Read the subplot arguments as rows, columns and position.',
      solution: `x       0    π/2    π    3π/2   2π
y       2     0    −2      0     2
z       0     1     0     −1     0
y.^2    4     0     4      0     4`,
      steps: [
        'In the original, join the five samples with straight segments. In the replacement, clear only the top axes with cla. The six curves start at ±1, ±2 and ±3, cross zero together and reverse at π. These are amplitudes multiplying cos(u).',
        'The lower panel has three visible bars of height 4. The two zero-height bars lie on the baseline.',
        'Without hold on, the red series replaces the blue series in the upper axes. The lower panel is unchanged. The dot squares each entry separately. A 1 × 5 row cannot be raised to the second power using matrix multiplication.'
      ],
      checks: ['The two axes are stacked and all five blue and red values are correct.', 'The line segments, markers, styles and grid match.', 'The five bar heights are 4, 0, 4, 0, 4.', 'I explained both hold on and the element-wise power.', 'The replacement draws six scaled cosines on just the top axes with the requested limits.'],
      source: 'Chapter 5 Plotting · slides 8–13, 19–21 · MATLAB Summary, slides 22–26 · week9_10.m, lines 106–148'
    },
    {
      topic: 'UML', skill: 'Design a small class hierarchy',
      prompt: 'A drawing program uses one common type called Figure. A Disk is a Figure. A Box is also a Figure. Convert this specification into a UML class diagram using the lecture conventions.',
      tasks: [
        'Figure stores a private integer colour. It has a public constructor taking c and a public getColour() returning an int without modifying the object.',
        'Disk adds a private double radius. Its public constructor takes c and r. Box adds private doubles width and height. Its public constructor takes c, w and h.',
        'Each subclass provides its own public area() returning a double without modifying the object. Draw the two relationships. List only members declared in each class.',
        'Under the diagram, write the C++ constructor definition for Box that initializes all three values without setters.'
      ],
      sketch: true,
      hint: 'Separate what is shared from what belongs to only one subclass. Look at the order in which base and derived constructors run.',
      diagram: [
        ['Figure', ['− colour: int'], ['+ Figure(c: int)', '+ getColour(): int const']],
        ['Disk', ['− radius: double'], ['+ Disk(c: int, r: double)', '+ area(): double const']],
        ['Box', ['− width: double', '− height: double'], ['+ Box(c: int, w: double,', '      h: double)', '+ area(): double const']]
      ],
      solution: `Box::Box(int c, double w, double h)
    : Figure(c), width(w), height(h) {}`,
      steps: [
        'Place the shared colour field once in Figure. The two generalization arrows point up to Figure. Disk and Box are siblings.',
        'All operations are public. The queries are const. A constructor has the class name and no return type.',
        'The base constructor initializes the private colour before the members of Box are initialized. Trying to initialize colour directly in Box would be invalid.'
      ],
      checks: ['Figure owns colour and the getter.', 'Disk and Box have the correct separate fields and types.', 'All three constructors have the right parameter lists.', 'Both area() entries and the getter are public and const. Both hollow triangles point to Figure.', 'The Box initializer list calls Figure(c) and initializes both dimensions.'],
      source: '1-3 Objects and Classes · pp. 10–11 · 1-5 Object-Oriented Programming · pp. 12, 17 · COMP139_UML, slide 28',
      link: 'lecture%20slides/1-3_Objects_and_Classes.pdf#page=10', linkText: 'See UML notation'
    }
  ]
};

// Paper C uses a supplied test driver and expected results as the specification.
window.compWritten.C = [
  {
    topic: 'C++', lecture: 'oop', skill: 'Complete two classes and a vector loop',
    prompt: 'Write Force2D and Force3D so this test program works. Fill in the loop at the end. Leave the supplied calls unchanged.',
    code: `#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

// Write both classes here.

int main() {
    Force2D zero;
    cout << zero.magnitude() << endl;   // 0

    Force3D a(5, 12);
    Force3D b(2, 3, 6);
    Force3D c(4, 0, 3);
    vector<Force3D> forces;
    forces.push_back(a);
    forces.push_back(b);
    forces.push_back(c);

    // More forces may be added here.
    // Print each magnitude, in insertion order.
    // For these inputs the next lines are 13, 7, 5.
}`,
    tasks: [
      'Force2D stores double components x and y, both initially zero unless supplied. Provide a virtual magnitude() const that returns √(x² + y²).',
      'Force3D inherits publicly from Force2D and adds only z. Override magnitude() const to return √(x² + y² + z²). Both two- and three-argument calls must work.',
      'Write one loop that works for any number of elements, including none. Use the vector already supplied.'
    ],
    hint: 'List the argument counts used in main(). Compare the two calls that create a and b. Then check whether one element of forces is an object or a pointer.',
    note: 'Insert the classes before main(). Put the last loop inside main() after the push_back calls.',
    solution: `class Force2D {
protected:
    double x, y;
public:
    Force2D(double a = 0, double b = 0)
        : x(a), y(b) {}
    virtual double magnitude() const {
        return sqrt(x*x + y*y);
    }
    virtual ~Force2D() = default;
};

class Force3D : public Force2D {
    double z;
public:
    Force3D(double a, double b, double c = 0)
        : Force2D(a, b), z(c) {}
    double magnitude() const override {
        return sqrt(x*x + y*y + z*z);
    }
};

// Add this loop inside main():
for (size_t i = 0; i < forces.size(); ++i) {
    cout << forces[i].magnitude() << endl;
}`,
    steps: [
      'Force2D zero needs a constructor that accepts no arguments. Both defaults are 0. Force3D a(5, 12) needs z to default to 0. An overload would also work.',
      'The base owns x and y. Its constructor receives a and b. Only z is new. The test calls magnitude() without arguments, so read stored fields. In C++, ^ means bitwise XOR. Square with x*x.',
      'The vector stores objects, so use a dot. A range loop over const auto& works too. The lengths are √0, √169, √49 and √25, giving 0, 13, 7 and 5.'
    ],
    checks:['Force2D owns x and y and the no-argument call initializes both to zero.', 'Force3D publicly inherits, adds only z and passes x and y to the base.', 'The two-argument call sets z to zero and the three-argument call uses the supplied value.', 'Both magnitude methods have matching no-argument const signatures and the right square roots.', 'One loop visits every object once in order and works with an empty vector.'],
    source:'Lecture 1-5 · slides 12–17, 20–23 and 29–33 · Test-driver format adapted from the midterm',
    ref:1
  },
  {
    topic:'MATLAB', lecture:5, skill:'Reproduce the figure in one loop',
    prompt:'Write a MATLAB script that draws the eight curves below. All curves are scaled versions of one trigonometric function. Each finishes at 2π. Match the axes and grid. Colours may vary.',
    target:'cosines',
    tasks:['Create a row vector x from 0 to 2π in steps of π/100. Read the signed multipliers from the graph.', 'Use one loop to keep all eight curves on the same axes. Set the line width to 1.5.', 'Give the two x values in this range where all the curves cross zero. Explain what would happen if you moved the multiplier inside the function.'],
    hint:'Which standard trigonometric function is 1 at x = 0 and −1 at x = π? The height of each curve at zero gives its multiplier.',
    solution:`x = 0:pi/100:2*pi;
a = [2 3 4 5 -2 -3 -4 -5];
figure
hold on
for k = a
    plot(x, k*cos(x), 'LineWidth', 1.5)
end
hold off
axis([0 7 -5 5])
grid on`,
    steps:[
      'At x = 0 the values are ±2, ±3, ±4 and ±5. Cosine starts at 1, so those initial heights multiply cos(x). The graph stops at 2π even though the axes extend to 7.',
      'Each pass takes one scalar from the row vector a. A scalar times the complete row of samples scales every height. Setting hold on once keeps earlier curves visible.',
      'All curves are zero at π/2 and 3π/2. Writing cos(k*x) instead changes frequency. Each curve would start at 1, and positive and negative k would give the same curve.'
    ],
    checks:['The sample vector has 201 entries with step π/100.', 'The multiplier list has eight correct signed values.', 'The loop scales cosine outside the function.', 'All curves remain visible with the right limits, grid and line width.', 'I found both zeros and explained the effect of changing frequency.'],
    source:'Chapter 5 · Plotting, slides 8–13 and 19–21 · week9_10.m, amplitude examples',
    ref:5
  },
  {
    topic:'UML', lecture:'uml', skill:'Translate a short requirement into UML',
    prompt:'A bank records customers and accounts. Each customer may hold any number of accounts, including none. Each account has exactly one customer. Joint accounts are excluded. An account can be reassigned to another customer. The bank owns the records independently.',
    tasks:[
      'A customer has a unique integer id and a string name. An account has a unique integer number and a double balance. Show private fields and a public getter for each identifier.',
      'Draw a labelled association with the multiplicity at each end. Make the link navigable in both directions.',
      'Use C++ pointer fields to show how each class could find its counterpart. Give the two declarations and explain which side needs a vector.'
    ],
    association:true, ends:['1','holds','0..*'], sketch:true,
    hint:'Pick a single account first. How many customers are linked to it? Put that answer at the Customer end of the line.',
    diagram:[
      ['Customer',['− id: int {unique}','− name: string','− accounts: vector<Account*>'],['+ getId(): int const']],
      ['Account',['− number: int {unique}','− balance: double','− owner: Customer*'],['+ getNumber(): int const']]
    ],
    solution:`// In Customer
std::vector<Account*> accounts;

// In Account
Customer* owner;`,
    steps:[
      'Put 1 beside Customer because each account has exactly one customer. Put 0..* beside Account because one customer can have zero or many accounts.',
      'A single pointer stores the customer for an account. A vector stores all the accounts for a customer. The bank must ensure that owner is valid, that identifiers are unique and that both directions agree after a reassignment.',
      'A plain association fits independent records. The role is ownership of an account in the banking sense. It does not mean that destroying a Customer object must destroy all Account objects.'
    ],
    checks:['Both classes have the correct typed private fields and unique identifiers.', 'Both identifier getters are public and return int.', 'The line is labelled and shows a two-way association.', 'The 1 is at Customer and 0..* at Account.', 'Customer holds a vector of account pointers and Account holds one valid customer pointer.'],
    source:'Week 13 · COMP139_UML · slides 18–19, 22–25 and the banking design exercise on 31–32',
    ref:9
  }
];
