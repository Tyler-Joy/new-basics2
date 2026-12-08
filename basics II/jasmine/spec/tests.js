
describe('lastThree', function() {
    it('lastThree of [1, 2, 3] should be [1, 2, 3]', function() {
        expect(lastThree([1, 2, 3])).toEqual([1, 2, 3]);
    });

    it('lastThree of [1, 2, 3, 4] should be [2, 3, 4]', function() {
        expect(lastThree([1, 2, 3, 4])).toEqual([2, 3, 4]);
    });

    it('lastThree of [] should be []', function() {
        expect(lastThree([])).toEqual([]);
    });

    it('lastThree of [1, 2] should be [1, 2]', function() {
        expect(lastThree([1, 2])).toEqual([1, 2]);
    });

    it('lastThree of [5, 4, 3, 2] should be [4, 3, 2]', function() {
        expect(lastThree([5, 4, 3, 2])).toEqual([4, 3, 2]);
    });
});

describe('sum', function() {
    it('sum of [1, 2, 3] should be 6', function() {
        expect(sum([1, 2, 3])).toEqual(6);
    });

    it('sum of [] should be 0', function() {
        expect(sum([])).toEqual(0);
    });
});

describe('sumOfLonger', function() {
    it('sumOfLonger between [] and [1] should be 1', function() {
        expect(sumOfLonger([], [1])).toEqual(1);
    });

    it('sumOfLonger between [1] and [1] should be 2', function() {
        expect(sumOfLonger([1], [1])).toEqual(2);
    });

    it('sumOfLonger between [2] and [1] should be 3', function() {
        expect(sumOfLonger([2], [1])).toEqual(3);
    });

    it('sumOfLonger between [2, 2] and [1] should be 4', function() {
        expect(sumOfLonger([2, 2], [1])).toEqual(4);
    });

    it('sumOfLonger between [1, 2, 3] and [1] should be 6', function() {
        expect(sumOfLonger([1, 2, 3], [1])).toEqual(6);
    });

    it('sumOfLonger between [1, 2, 3], [1, 2, 3 and 4] should be 10', function() {
        expect(sumOfLonger([1, 2, 3], [1, 2, 3, 4])).toEqual(10);
    });
});

describe('arrayEquals', function() {
    it('[1, 2, 3] equals [1, 2, 3]', function() {
      expect(arrayEquals([1, 2, 3], [1, 2, 3])).toEqual(true);
    });

    it('[] equals []', function() {
      expect(arrayEquals([], [])).toEqual(true);
    });

    it('[1] does not equal [1, 2]', function() {
      expect(arrayEquals([1], [1, 2])).toEqual(false);
    });
});

describe('differenceFromMinimum', function() {
    it('differenceFromMinimum for [260.0, 195.0, 390.0] should be [65.0, 0.0, 195.0]', function() {
        expect(differenceFromMinimum([260.0, 195.0, 390.0])).toEqual([
            65.0,
            0.0,
            195.0
        ]);
    });

    it('differenceFromMinimum for [650.0, 65.0, 2080.0] should be [585.0, 0.0, 2015.0]', function() {
        expect(differenceFromMinimum([650.0, 65.0, 2080.0])).toEqual([
            585.0,
            0.0,
            2015.0
        ]);
    });
});

describe('hashtags', function() {
    it("hashtags('#python is #totes the best.') should be ['#python', '#totes']", function() {
        expect(hashtags('#python is #totes the best.')).toEqual([
            '#python',
            '#totes'
        ]);
    });

    it("hashtags('@nate ... who says #totes') should be ['#totes']", function() {
        expect(hashtags('@nate ... who says #totes')).toEqual(['#totes']);
    });

    it("hashtags('@SomeFashionStore is having a #FireSale on trendy #Totes') should be ['#FireSale', '#Totes']", function() {
        expect(
            hashtags(
                '@SomeFashionStore is having a #FireSale on trendy #Totes'
            )
        ).toEqual(['#FireSale', '#Totes']);
    });
});

describe('mentions', function() {
    it("mentions('#python is #totes the best.') should be []", function() {
        expect(mentions('#python is #totes the best.')).toEqual([]);
    });

    it("mentions('@nate ... who says #totes') should be ['@nate']", function() {
        expect(mentions('@nate ... who says #totes')).toEqual(['@nate']);
    });

    it("mentions('@SomeFashionStore is having a #FireSale on trendy #Totes') should be ['@SomeFashionStore']", function() {
        expect(
            mentions(
                '@SomeFashionStore is having a #FireSale on trendy #Totes'
            )
        ).toEqual(['@SomeFashionStore']);
    });
});

describe('parseInventoryString', function() {
    it("parseInventoryString('Coke\\t0.40\\t1.00') should be ['Coke', 0.4, 1.0]", function() {
        expect(parseInventoryString('Coke\t0.40\t1.00')).toEqual([
            'Coke',
            0.4,
            1.0
        ]);
    });

    it("parseInventoryString('Tab\\t0.54\\t1.49') should be ['Tab', 0.54, 1.49]", function() {
        expect(parseInventoryString('Tab\t0.54\t1.49')).toEqual([
            'Tab',
            0.54,
            1.49
        ]);
    });

    it("parseInventoryString('Pepsi\\t1\\t1.49') should be ['Pepsi', 1.0, 1.49]", function() {
        expect(parseInventoryString('Pepsi\t1\t1.49')).toEqual([
            'Pepsi',
            1.0,
            1.49
        ]);
    });
});