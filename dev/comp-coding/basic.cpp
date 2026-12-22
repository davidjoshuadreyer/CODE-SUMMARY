#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

class Point {
    double x, y;
public:
    Point(double a = 0, double b = 0) : x(a), y(b) {}
    double getRadius() const { return sqrt(x*x + y*y); }
};

int main() {
    vector<Point> v = {Point(), Point(3,4)};
    for (const Point& p : v)
        cout << p.getRadius() << '\n';
}
