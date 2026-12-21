#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

class Point2D {
protected:
    double x, y;
public:
    Point2D(double a = 0, double b = 0) : x(a), y(b) {}
    virtual double length() const {
        // Multiply to square. In C++, ^ means bitwise XOR.
        return sqrt(x*x + y*y);
    }
    virtual ~Point2D() = default;
};

class Point3D : public Point2D {
private:
    double z;
public:
    // With two arguments, the default puts z at zero.
    Point3D(double a, double b, double c = 0)
        : Point2D(a, b), z(c) {}
    double length() const override {
        return sqrt(x*x + y*y + z*z);
    }
};

int main() {
    Point2D origin;
    vector<Point3D> points;
    points.push_back(Point3D(6, 8));
    points.push_back(Point3D(1, 2, 2));
    points.push_back(Point3D(2, 3, 6));
    cout << origin.length() << '\n';
    for (size_t i = 0; i < points.size(); ++i) {
        cout << points[i].length() << '\n';
    }
}
