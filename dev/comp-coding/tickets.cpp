#include <iostream>
#include <vector>
using namespace std;

class Ticket {
    double price;
public:
    Ticket(double p) : price(p) {}
    virtual double cost() const { return price; }
    virtual ~Ticket() = default;
};

class StudentTicket : public Ticket {
public:
    StudentTicket(double p) : Ticket(p) {}
    double cost() const override {
        return Ticket::cost() / 2;
    }
};

int main() {
    Ticket regular(12);
    StudentTicket student(20);
    vector<Ticket*> tickets = {&regular, &student};
    double total = 0;
    for (Ticket* t : tickets) {
        double charge = t->cost();
        cout << charge << '\n';
        total += charge;
    }
    cout << total << '\n';
}
