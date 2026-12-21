% Trace all eight curves on one set of axes.
x = 0:pi/100:2*pi;
heights = [2 3 4 5 -2 -3 -4 -5];

figure
hold on
for a = heights
    y = a*cos(x);
    plot(x,y,'LineWidth',1.5)
end
hold off
axis([0 7 -5 5])
grid on

% Alternative: draw all the curves in a single call.
% A column times a row gives one curve per row of Y.
% Y = heights' * cos(x);
% figure
% plot(x,Y,'LineWidth',1.5)
% axis([0 7 -5 5])
% grid on
