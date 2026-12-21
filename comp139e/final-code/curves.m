% The first panel contains two curves on the same axes.
x = 0:pi/100:2*pi;
y = cos(4*x);
z = sin(x);

figure
subplot(2,1,1)
plot(x,y,'b-','LineWidth',2)
hold on
plot(x,z,'r--','LineWidth',2)
hold off
axis([0 2*pi -1.25 1.25])
grid on
xlabel('x (rad)')
ylabel('Amplitude')
legend('cos(4x)','sin(x)','Location','northoutside', ...
       'Orientation','horizontal')

% Five samples make four intervals. Square each entry.
t = 0:pi/2:2*pi;
h = (2*cos(t)).^2;
% Heights are 4, 0, 4, 0, 4 to rounding precision.
subplot(2,1,2)
bar(t,h,'b')
axis([-pi/4 9*pi/4 0 5])
xticks(t)
xticklabels({'0','\pi/2','\pi','3\pi/2','2\pi'})
grid on
xlabel('t (rad)')
ylabel('Squared amplitude')
