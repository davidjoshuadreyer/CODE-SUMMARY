#include <algorithm>
#include <cstddef>
#include <iostream>
#include <vector>
using namespace std;

class Company;  // A pointer only needs a forward declaration.

class Exchange {
    vector<Company*> companies;
public:
    void list(Company& company);
    size_t companyCount() const { return companies.size(); }
};

class Company {
    friend class Exchange;  // Exchange updates both lists.
    vector<Exchange*> exchanges;
public:
    size_t exchangeCount() const { return exchanges.size(); }
};

// Define this method after Company so its fields are known.
void Exchange::list(Company& company) {
    auto pos = find(companies.begin(), companies.end(), &company);
    if (pos != companies.end()) {
        return;  // The same pair is already linked.
    }
    companies.push_back(&company);
    company.exchanges.push_back(this);
}

int main() {
    // The links borrow addresses. Keep the objects alive.
    Exchange east, west;
    Company solar, wind;
    east.list(solar);
    east.list(wind);
    west.list(solar);
    east.list(solar);  // Duplicate, ignored

    cout << "east " << east.companyCount() << '\n';
    cout << "west " << west.companyCount() << '\n';
    cout << "solar " << solar.exchangeCount() << '\n';
    cout << "wind " << wind.exchangeCount() << '\n';
}
