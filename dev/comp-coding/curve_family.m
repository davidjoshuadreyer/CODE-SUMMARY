x = 0:pi/100:2*pi;
heights = [2 3 4 5 -2 -3 -4 -5];
figure
hold on
for a = heights
    plot(x,a*cos(x),'LineWidth',1.5)
end
hold off
axis([0 7 -5 5])
grid on
