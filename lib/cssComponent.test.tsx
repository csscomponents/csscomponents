import { describe, it, expect } from "vitest";
import { render, screen } from '@testing-library/react';
import { cssComponent } from './cssComponent';
import { createRef, type ComponentProps } from 'react';

const BASE_CLASSNAME = 'baseTestClassName';
const SECONDARY_CLASSNAME = 'secondaryTestClassName';
const TEST_ID = 'test-element';
const TEST_VAR = '--var-test';
const CssTest = cssComponent('div', BASE_CLASSNAME, {
    $secondaryClass: SECONDARY_CLASSNAME,
    _varTest: TEST_VAR,
});

function Component(props?: Partial<ComponentProps<typeof CssTest>>) {
    return (
        <CssTest data-testid={TEST_ID} {...props} />
    );
}

describe('cssComponent', () => {

    it('renders test element without error', () => {
        render(<Component />);

        expect(screen.getByTestId(TEST_ID)).toBeInTheDocument();
    });

    it('allows normal HTML props', () => {
        render(<Component
            id="test-id"
            onClick={() => {}}
            data-anything="could be anything"
            role="tab"
            aria-hidden="false"
        />);

        const div = screen.getByTestId(TEST_ID);

        expect(div.id).toBe('test-id');
        expect(div.dataset.anything).toBe('could be anything');
        expect(div.getAttribute('aria-hidden')).toBe('false');
    });

    it('forwards passed ref', () => {
        const ref = createRef<HTMLDivElement>();

        render(<Component ref={ref} />);

        const div = screen.getByTestId(TEST_ID);

        expect(div).toEqual(ref.current);
    });

    it('allows a component to have no variable configuration', () => {
        const NoCssVarsComponent = cssComponent('span', 'test');

        render(<NoCssVarsComponent id="testid">Test Text</NoCssVarsComponent>);

        const div = screen.getByText('Test Text');

        expect(div.id).toBe('testid');
    });

    describe('className tests', () => {
        it('contains the secondary class if the prop is set to true', () => {
            render(<Component $secondaryClass />);
    
            expect(screen.getByTestId(TEST_ID)).toHaveClass(SECONDARY_CLASSNAME);
        });
    
        it('omits the secondary class if the prop is set to false', () => {
            render(<Component $secondaryClass={false} />);
    
            expect(screen.getByTestId(TEST_ID)).not.toHaveClass(SECONDARY_CLASSNAME);
        });
    
        it('omits the secondary class if the prop is omitted', () => {
            render(<Component />);
    
            expect(screen.getByTestId(TEST_ID)).not.toHaveClass(SECONDARY_CLASSNAME);
        });
    });

    describe('css variable tests', () => {
        function getTestVarValue() {
            const component = screen.getByTestId(TEST_ID)
            return getComputedStyle(component).getPropertyValue(TEST_VAR).trim();
        };

        it('sets the CSS variable to a measurement if set', () => {
            render(<Component _varTest="-999rem" />);

            expect(getTestVarValue()).toBe("-999rem");
        });

        it('sets the CSS variable to a color if set', () => {
            render(<Component _varTest="#ff00ff" />);

            expect(getTestVarValue()).toBe("#ff00ff");
        });

        it('sets the CSS variable to a plain number if set', () => {
            render(<Component _varTest={6789} />);

            expect(getTestVarValue()).toBe("6789");
        });

        it('omits the CSS variable if absent', () => {
            render(<Component />);

            expect(getTestVarValue()).toBe("");
        });
    });

});
