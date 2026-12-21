#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Shape {
    string colour;
public:
    Shape(string c) : colour(c) {}
    string getColour() const { return colour; }
    virtual double area() const = 0;  // Abstract base class
    virtual ~Shape() = default;
};

class Rectangle : public Shape {
    double width, height;
public:
    Rectangle(string c, double w, double h)
        : Shape(c), width(w), height(h) {}
    double area() const override { return width * height; }
};

class Triangle : public Shape {
    double base, height;
public:
    Triangle(string c, double b, double h)
        : Shape(c), base(b), height(h) {}
    double area() const override { return base * height / 2; }
};

int main() {
    Rectangle box("blue", 3, 4);
    Triangle roof("red", 5, 3);
    vector<Shape*> shapes;  // Both objects outlive this vector.
    shapes.push_back(&box);
    shapes.push_back(&roof);

    double total = 0;
    for (auto it = shapes.begin(); it != shapes.end(); ++it) {
        Shape* s = *it;  // One element is a pointer.
        double a = s->area();  // Same call as (*it)->area()
        cout << s->getColour() << ' ' << a << '\n';
        total += a;
    }
    cout << "total " << total << '\n';
}
