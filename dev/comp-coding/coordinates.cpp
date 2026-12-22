#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

class Coordinate2D {
protected: double x, y;
public:
    Coordinate2D(double a = 0, double b = 0) : x(a), y(b) {}
    virtual double getRadius() const { return sqrt(x*x + y*y); }
    virtual ~Coordinate2D() = default;
};

class Coordinate3D : public Coordinate2D {
private: double z;
public:
    Coordinate3D(double a, double b, double c = 0)
        : Coordinate2D(a, b), z(c) {}
    double getRadius() const override {
        return sqrt(x*x + y*y + z*z);
    }
};

int main() {
    Coordinate2D origin;
    Coordinate3D a(3, 4);
    Coordinate3D b(2, 2, 1);
    vector<Coordinate3D> v;
    v.push_back(a);
    v.push_back(b);
    cout << origin.getRadius() << '\n';
    for (size_t i = 0; i < v.size(); ++i)
        cout << v[i].getRadius() << '\n';
}
